import { ImageResponse } from "next/og";
import { type NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const title = searchParams.get("title") ?? "Signals";
  const subtitle =
    searchParams.get("subtitle") ??
    "Private AI & Software Market Intelligence";

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "60px 80px",
          background: "linear-gradient(135deg, #0a2f2f 0%, #0d3d3d 50%, #115e5e 100%)",
          fontFamily: "Inter, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "40px",
          }}
        >
          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "10px",
              background: "#20b2aa",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontWeight: 700,
              fontSize: "20px",
            }}
          >
            S
          </div>
          <span
            style={{
              color: "#a8e8e3",
              fontSize: "20px",
              fontWeight: 600,
              letterSpacing: "-0.02em",
            }}
          >
            Signals by YipitData
          </span>
        </div>
        <div
          style={{
            color: "white",
            fontSize: "56px",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.15,
            maxWidth: "900px",
          }}
        >
          {title}
        </div>
        <div
          style={{
            color: "#7ad9d2",
            fontSize: "24px",
            marginTop: "20px",
            lineHeight: 1.4,
            maxWidth: "700px",
          }}
        >
          {subtitle}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
