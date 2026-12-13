import { projects, type ProjectImage } from "@/content/projects";
import { orderProjectImagePaths } from "@/lib/project-images";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

type Repository = {
  owner: string;
  name: string;
};

type RepositoryImageResult = {
  images: ProjectImage[];
  warning?: string;
};

const githubHeaders: HeadersInit = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  "User-Agent": "portfolio-project-image-gallery",
  ...(process.env.GITHUB_TOKEN
    ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
    : {}),
};

const cacheHeaders = {
  "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function getRepository(url: string): Repository {
  const parsedUrl = new URL(url);
  const [owner, rawName] = parsedUrl.pathname.split("/").filter(Boolean);

  if (parsedUrl.hostname !== "github.com" || !owner || !rawName) {
    throw new Error(`Invalid GitHub repository URL: ${url}`);
  }

  return { owner, name: rawName.replace(/\.git$/i, "") };
}

async function getRepositoryImages(
  repository: Repository,
  projectName: string
): Promise<RepositoryImageResult> {
  const repositoryPath = `https://api.github.com/repos/${encodeURIComponent(repository.owner)}/${encodeURIComponent(repository.name)}`;
  const repositoryResponse = await fetch(repositoryPath, {
    headers: githubHeaders,
    next: { revalidate: 3600 },
  });

  if (!repositoryResponse.ok) {
    throw new Error(
      `${repository.owner}/${repository.name}: repository lookup returned ${repositoryResponse.status}`
    );
  }

  const repositoryData: unknown = await repositoryResponse.json();
  const defaultBranch =
    isRecord(repositoryData) && typeof repositoryData.default_branch === "string"
      ? repositoryData.default_branch
      : undefined;

  if (!defaultBranch) {
    throw new Error(
      `${repository.owner}/${repository.name}: default branch was not returned`
    );
  }

  const treePath = `${repositoryPath}/git/trees/${encodeURIComponent(defaultBranch)}?recursive=1`;
  const treeResponse = await fetch(treePath, {
    headers: githubHeaders,
    next: { revalidate: 3600 },
  });

  if (!treeResponse.ok) {
    throw new Error(
      `${repository.owner}/${repository.name}: file listing returned ${treeResponse.status}`
    );
  }

  const treeData: unknown = await treeResponse.json();
  const tree = isRecord(treeData) && Array.isArray(treeData.tree)
    ? treeData.tree
    : [];
  const paths = tree.flatMap((entry) =>
    isRecord(entry) && entry.type === "blob" && typeof entry.path === "string"
      ? [entry.path]
      : []
  );
  const imagePaths = orderProjectImagePaths(paths);
  const branchPath = defaultBranch
    .split("/")
    .map(encodeURIComponent)
    .join("/");

  return {
    images: imagePaths.map((path) => ({
      src: `https://raw.githubusercontent.com/${repository.owner}/${repository.name}/${branchPath}/${path
        .split("/")
        .map(encodeURIComponent)
        .join("/")}`,
      alt: `${projectName} ${path.split("/").pop()?.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ") ?? "image"}`,
    })),
    warning:
      isRecord(treeData) && treeData.truncated === true
        ? `${repository.owner}/${repository.name}: GitHub truncated the repository file listing`
        : undefined,
  };
}

export async function GET(_request: Request, { params }: RouteContext) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return Response.json({ error: "Project not found" }, { status: 404 });
  }

  const repositoryUrls = [
    project.github,
    ...(project.versions?.map((version) => version.repository) ?? []),
  ];
  const repositories = Array.from(
    new Map(
      repositoryUrls.map((url) => {
        const repository = getRepository(url);
        return [`${repository.owner}/${repository.name}`.toLowerCase(), repository];
      })
    ).values()
  );
  const results = await Promise.allSettled(
    repositories.map((repository) =>
      getRepositoryImages(repository, project.name)
    )
  );
  const fulfilled = results.filter(
    (result): result is PromiseFulfilledResult<RepositoryImageResult> =>
      result.status === "fulfilled"
  );
  const warnings = [
    ...fulfilled.flatMap((result) =>
      result.value.warning ? [result.value.warning] : []
    ),
    ...results.flatMap((result) =>
      result.status === "rejected" ? [String(result.reason)] : []
    ),
  ];

  if (fulfilled.length === 0) {
    return Response.json(
      {
        error: "Could not load images from the public project repositories.",
        details: warnings,
      },
      { status: 502 }
    );
  }

  const uniqueImages = new Map<string, ProjectImage>();
  for (const result of fulfilled) {
    for (const image of result.value.images) {
      uniqueImages.set(image.src, image);
    }
  }

  return Response.json({
    images: Array.from(uniqueImages.values()),
    warnings,
  }, { headers: cacheHeaders });
}
