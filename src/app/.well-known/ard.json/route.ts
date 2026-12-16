import { buildArdManifest } from "@/lib/ard";

export const dynamic = "force-static";

export function GET(): Response {
  const manifest = buildArdManifest();
  return new Response(JSON.stringify(manifest, null, 2), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
