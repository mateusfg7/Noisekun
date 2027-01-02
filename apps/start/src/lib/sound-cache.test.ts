import { Blob } from "node:buffer";

import { beforeEach, describe, expect, it, vi } from "vitest";

import { handleSound } from "./sound-cache";

const URL_PREFIX = "https://cdn.noisekun.com/sounds";

/** Requests a sound, waiting for it to be saved. */
async function request(name: string, range?: string) {
  const pending: Promise<unknown>[] = [];

  const response = await handleSound({
    event: {
      waitUntil: (promise: Promise<unknown>) => {
        pending.push(promise);
      },
    },
    request: new Request(`${URL_PREFIX}/${name}`, {
      headers: range === undefined ? {} : { range },
    }),
  });

  await Promise.all(pending);

  return response;
}

describe(handleSound, () => {
  const fetchMock = vi.fn<typeof fetch>();

  beforeEach(() => {
    const saved = new Map<string, Response>();

    // Node's `Response` can't read the one from jsdom.
    vi.stubGlobal("Blob", Blob);

    vi.stubGlobal("caches", {
      open: async () =>
        await Promise.resolve({
          match: async (url: string) =>
            await Promise.resolve(saved.get(url)?.clone()),
          put: async (url: string, response: Response) => {
            saved.set(url, new Response(await response.arrayBuffer()));
          },
        }),
    });

    fetchMock.mockReset();
    fetchMock.mockImplementation(
      async () =>
        await Promise.resolve(
          new Response("0123456789", { headers: { "content-length": "10" } })
        )
    );

    vi.stubGlobal("fetch", fetchMock);
  });

  it("downloads a sound only once", async () => {
    await request("rain.ogg");
    const response = await request("rain.ogg");

    await expect(response.text()).resolves.toBe("0123456789");
    expect(fetchMock).toHaveBeenCalledOnce();
  });

  it("answers the first range request with the whole file", async () => {
    const response = await request("wind.ogg", "bytes=0-");

    expect(response.status).toBe(206);
    expect(response.headers.get("content-range")).toBe("bytes 0-9/10");
  });

  it("cuts ranges from the saved file", async () => {
    await request("fire.ogg");
    const response = await request("fire.ogg", "bytes=2-4");

    expect(response.status).toBe(206);
    await expect(response.text()).resolves.toBe("234");
  });

  it("doesn't save failed downloads", async () => {
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 500 }));

    const failed = await request("night.ogg");
    const retried = await request("night.ogg");

    expect(failed.status).toBe(500);
    expect(retried.status).toBe(200);
  });
});
