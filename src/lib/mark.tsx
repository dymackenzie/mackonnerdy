import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/** PNG copies of app/icon.svg, for browsers and devices that can't use the SVG. Shared by icon + apple-icon. */
export async function renderMark(size: number, background = "transparent") {
  const svg = await readFile(join(process.cwd(), "src/app/icon.svg"));
  // a filled square needs some air round the letters, a see-through one doesn't
  const markSize = Math.round(size * (background === "transparent" ? 1 : 0.82));
  // eslint-disable-next-line @next/next/no-img-element
  const mark = <img src={`data:image/svg+xml;base64,${svg.toString("base64")}`} width={markSize} height={markSize} alt="" />;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background,
        }}
      >
        {mark}
      </div>
    ),
    { width: size, height: size },
  );
}
