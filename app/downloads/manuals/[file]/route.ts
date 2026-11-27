import { manualSources } from "../../../manual-downloads";

type Context = { params: Promise<{ file: string }> };

async function serveManual(method: "GET" | "HEAD", { params }: Context) {
  const { file } = await params;
  const url = manualSources.get(file);
  if (!url) return new Response(null, { status: 404 });

  // Stream the manufacturer's original edition with a readable download filename.
  try {
    const source = await fetch(url, { method, signal: AbortSignal.timeout(12000) });
    const type = source.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase();
    if (source.ok && type === "application/pdf") {
      return new Response(source.body, {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename="${file}"`,
          "X-Content-Type-Options": "nosniff",
        },
      });
    }
    await source.body?.cancel();
  } catch {
    // A visitor can still open the PDF directly if the site's connection fails.
  }
  return Response.redirect(url, 302);
}

export function GET(_request: Request, context: Context) {
  return serveManual("GET", context);
}

export function HEAD(_request: Request, context: Context) {
  return serveManual("HEAD", context);
}
