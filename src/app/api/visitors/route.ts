import { NextResponse } from "next/server";
import { get, put, BlobPreconditionFailedError } from "@vercel/blob";

const COUNTER_PATH = "metrics/visitors.json";
let fallbackMemoryCount = 1;

async function readStreamJson(stream: ReadableStream<Uint8Array>): Promise<{ count?: number }> {
  const text = await new Response(stream).text();
  return JSON.parse(text) as { count?: number };
}

async function readBlobCount(): Promise<{ count: number; etag?: string } | null> {
  const result = await get(COUNTER_PATH, {
    access: "private",
    useCache: false,
  });

  if (!result || result.statusCode !== 200) {
    return null;
  }

  const parsed = await readStreamJson(result.stream);
  return {
    count: typeof parsed.count === "number" && Number.isFinite(parsed.count) ? parsed.count : 0,
    etag: result.blob.etag,
  };
}

export async function GET() {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json(
      { count: fallbackMemoryCount, source: "memory" },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const current = await readBlobCount();
    const count = current?.count ?? 0;
    return NextResponse.json(
      { count, source: "blob" },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      { count: fallbackMemoryCount, source: "fallback" },
      { headers: { "Cache-Control": "no-store" } }
    );
  }
}

export async function POST() {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    fallbackMemoryCount += 1;
    return NextResponse.json(
      { count: fallbackMemoryCount, source: "memory" },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  for (let attempt = 0; attempt < 4; attempt += 1) {
    try {
      const existing = await readBlobCount();
      const nextCount = (existing?.count ?? 0) + 1;

      await put(COUNTER_PATH, JSON.stringify({ count: nextCount }), {
        access: "private",
        contentType: "application/json",
        addRandomSuffix: false,
        allowOverwrite: Boolean(existing?.etag),
        ifMatch: existing?.etag,
        cacheControlMaxAge: 60,
      });

      return NextResponse.json(
        { count: nextCount, source: "blob" },
        { headers: { "Cache-Control": "no-store" } }
      );
    } catch (err) {
      if (err instanceof BlobPreconditionFailedError && attempt < 3) {
        continue;
      }
      if (attempt === 3) {
        fallbackMemoryCount += 1;
        return NextResponse.json(
          { count: fallbackMemoryCount, source: "fallback" },
          { headers: { "Cache-Control": "no-store" } }
        );
      }
    }
  }

  return NextResponse.json(
    { count: fallbackMemoryCount, source: "fallback" },
    { headers: { "Cache-Control": "no-store" } }
  );
}
