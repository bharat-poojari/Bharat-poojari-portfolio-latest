import { describe, expect, it } from "vitest";
import {
  getPreferredProjectPreviews,
  orderProjectImagePaths,
} from "@/lib/project-images";

describe("getPreferredProjectPreviews", () => {
  it("only returns preview.svg and preview.png, preferring SVG", () => {
    const images = [
      { src: "https://example.com/image.jpg" },
      { src: "https://example.com/preview.png" },
      { src: "https://example.com/assets/preview.svg" },
    ];

    expect(getPreferredProjectPreviews(images)).toEqual([
      images[2],
      images[1],
    ]);
  });
});

describe("orderProjectImagePaths", () => {
  it("prioritizes preview.svg, then preview.png, then other supported images", () => {
    expect(
      orderProjectImagePaths([
        "screenshots/home.webp",
        "preview.png",
        "screenshots/preview.svg",
        "preview.svg",
        "screenshots/photo.jpg",
        "notes/readme.txt",
      ])
    ).toEqual([
      "preview.svg",
      "screenshots/preview.svg",
      "preview.png",
      "screenshots/home.webp",
      "screenshots/photo.jpg",
    ]);
  });

  it("uses preview.png when preview.svg is unavailable", () => {
    expect(
      orderProjectImagePaths(["screenshots/home.webp", "preview.png"])
    ).toEqual(["preview.png", "screenshots/home.webp"]);
  });
});
