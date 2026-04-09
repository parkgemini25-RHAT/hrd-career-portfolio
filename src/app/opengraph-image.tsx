import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          height: "100%",
          width: "100%",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background:
            "radial-gradient(circle at top right, rgba(209,146,92,0.45), transparent 32%), linear-gradient(135deg, #0b1012 0%, #172127 65%, #23313a 100%)",
          color: "#f6f0e6",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 8, textTransform: "uppercase", opacity: 0.7 }}>
          HRD Architect Portfolio
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 118, lineHeight: 0.9 }}>Park Changyoon</div>
          <div style={{ maxWidth: 980, fontSize: 42, lineHeight: 1.25, opacity: 0.86 }}>
            교육, 조직문화, Agile, AI를 사업 성과 구조로 연결한 커리어 중심 포트폴리오
          </div>
        </div>
        <div style={{ display: "flex", gap: 20, fontSize: 26, opacity: 0.85 }}>
          <div>Career-led</div>
          <div>Transformation evidence</div>
          <div>Vibe-coded artifacts</div>
        </div>
      </div>
    ),
    size,
  );
}
