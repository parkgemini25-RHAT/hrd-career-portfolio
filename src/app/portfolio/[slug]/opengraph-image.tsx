import { ImageResponse } from "next/og";
import { getProjectBySlug } from "@/lib/portfolio-data";

type ProjectImageProps = {
  params: Promise<{ slug: string }>;
};

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function ProjectOpenGraphImage({
  params,
}: ProjectImageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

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
            "radial-gradient(circle at top right, rgba(209,146,92,0.42), transparent 32%), linear-gradient(135deg, #0b1012 0%, #16222b 50%, #2b3944 100%)",
          color: "#f6f0e6",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 8, textTransform: "uppercase", opacity: 0.7 }}>
          Project Case
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ maxWidth: 1000, fontSize: 78, lineHeight: 0.96 }}>
            {project?.title ?? "Portfolio Project"}
          </div>
          <div style={{ maxWidth: 980, fontSize: 34, lineHeight: 1.3, opacity: 0.86 }}>
            {project?.summary ??
              "문제 정의, 역할, 접근, 결과를 중심으로 정리한 커리어 증거형 케이스 스터디"}
          </div>
        </div>
        <div style={{ display: "flex", gap: 20, fontSize: 24, opacity: 0.82 }}>
          <div>{project?.organization ?? "Park Changyoon"}</div>
          <div>{project?.visibility === "public" ? "Public case" : "Summary only"}</div>
        </div>
      </div>
    ),
    size,
  );
}
