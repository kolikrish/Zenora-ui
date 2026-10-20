import { NextResponse } from "next/server";
import { getComponentSource } from "@/lib/componentSource";

// Reads component sources off disk, so this must not be statically evaluated.
export const dynamic = "force-dynamic";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const source = await getComponentSource(slug);
  if (!source) {
    return NextResponse.json({ error: `Unknown component: ${slug}` }, { status: 404 });
  }

  // ?format=file streams the raw file as a download; default returns JSON metadata.
  const url = new URL(request.url);
  const format = url.searchParams.get("format");
  if (format === "file") {
    const requestedFileName = url.searchParams.get("file");
    const targetFile = requestedFileName
      ? source.files.find(
          (f) =>
            f.name === requestedFileName ||
            f.name.endsWith(`/${requestedFileName}`) ||
            f.name.split("/").pop() === requestedFileName,
        )
      : null;

    const fileToDownload = targetFile ?? { name: source.fileName, code: source.code };
    const basename = fileToDownload.name.split("/").pop() ?? fileToDownload.name;

    return new NextResponse(fileToDownload.code, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Content-Disposition": `attachment; filename="${basename}"`,
      },
    });
  }

  return NextResponse.json(source);
}
