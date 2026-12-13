const IMAGE_FILE_PATTERN = /\.(?:avif|bmp|gif|ico|jpe?g|png|svg|tiff?|webp)$/i;

export function getPreferredProjectPreviews<T extends { src: string }>(
  images: T[]
): T[] {
  return images
    .filter((image) => {
      try {
        return /\/preview\.(?:svg|png)$/i.test(new URL(image.src).pathname);
      } catch {
        return false;
      }
    })
    .sort((left, right) => {
      const leftIsSvg = /\.svg$/i.test(new URL(left.src).pathname);
      const rightIsSvg = /\.svg$/i.test(new URL(right.src).pathname);
      return Number(rightIsSvg) - Number(leftIsSvg);
    });
}

export function orderProjectImagePaths(paths: string[]): string[] {
  const imagePaths = Array.from(
    new Set(paths.filter((path) => IMAGE_FILE_PATTERN.test(path)))
  );
  const byName = (name: string) =>
    imagePaths
      .filter((path) => path.split("/").pop()?.toLowerCase() === name)
      .sort((left, right) => {
        const leftIsRoot = !left.includes("/");
        const rightIsRoot = !right.includes("/");
        return Number(rightIsRoot) - Number(leftIsRoot) || left.localeCompare(right);
      });

  const previewPaths = [...byName("preview.svg"), ...byName("preview.png")];

  return [...new Set([...previewPaths, ...imagePaths])];
}
