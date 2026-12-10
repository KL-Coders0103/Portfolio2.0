import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/siteConfig";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0E4A3F",
          color: "#F5EFE3",
          fontSize: 15,
          fontWeight: 800,
          borderRadius: 8,
          border: "2px solid #E8763F",
        }}
      >
        {siteConfig.monogram}
      </div>
    ),
    { ...size }
  );
}