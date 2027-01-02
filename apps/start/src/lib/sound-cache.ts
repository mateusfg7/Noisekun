import { createPartialResponse } from "serwist";

type SoundRequest = {
  event: Pick<ExtendableEvent, "waitUntil">;
  request: Request;
};

const CACHE_NAME = "sounds";

// Whole-file downloads still running, so the many requests an audio element
// makes for one sound share a single download.
const downloads = new Map<string, Promise<void>>();

async function saveSound(url: string, response: Response) {
  try {
    const cache = await caches.open(CACHE_NAME);
    await cache.put(url, response);
  } catch {
    // Out of space, or the connection dropped: the next request tries again.
  } finally {
    downloads.delete(url);
  }
}

async function readSound(request: Request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request.url);

  if (!cached) {
    return null;
  }

  return request.headers.has("range")
    ? await createPartialResponse(request, cached)
    : cached;
}

/** Answers "from the start to the end" without waiting for the whole file. */
function streamFromStart(response: Response) {
  const size = Number(response.headers.get("content-length"));
  const headers = new Headers(response.headers);
  headers.set("content-range", `bytes 0-${size - 1}/${size}`);

  return new Response(response.body, { headers, status: 206 });
}

/**
 * Serves sounds from the cache, saving each one whole the first time it's
 * requested. Files are never refreshed: a changed sound needs a new name.
 *
 * Audio elements ask for byte ranges, which can only be cut from responses the
 * service worker may read, so this only works for CORS requests.
 */
export async function handleSound({ event, request }: SoundRequest) {
  const { url } = request;

  await downloads.get(url);

  const cached = await readSound(request);

  if (cached) {
    return cached;
  }

  // Not `request`, which may ask for only a part of the file.
  const response = await fetch(url, { mode: "cors" });

  if (!response.ok) {
    return response;
  }

  const download = saveSound(url, response.clone());
  downloads.set(url, download);
  event.waitUntil(download);

  const range = request.headers.get("range");

  if (range === null) {
    return response;
  }

  return range === "bytes=0-" && response.headers.has("content-length")
    ? streamFromStart(response)
    : await createPartialResponse(request, response);
}
