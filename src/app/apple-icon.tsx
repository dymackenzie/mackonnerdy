import { renderMark } from "@/lib/mark";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  // paper square behind the mark, since iOS fills see-through icons with black
  return renderMark(180, "#edf0e8");
}
