import { afterAll, expect, test } from "bun:test";
import { siteHandler } from "../scripts/serve.ts";

const server = Bun.serve({ hostname: "127.0.0.1", port: 0, fetch: siteHandler() });
afterAll(() => server.stop(true));
const request = (path: string, method = "GET") => fetch(new URL(path, server.url), { method });

test("HEAD reports the headers of GET without a body", async () => {
  const get = await request("/assets/portrait.jpg");
  const head = await request("/assets/portrait.jpg", "HEAD");
  expect(head.status).toBe(200);
  expect(Number(head.headers.get("content-length"))).toBe((await get.bytes()).length);
  for (const name of ["content-type", "cache-control"])
    expect(head.headers.get(name)).toBe(get.headers.get(name));
  expect(await head.text()).toBe("");
});

test("only published files and read methods are served", async () => {
  expect((await request("/")).headers.get("content-type")).toStartWith("text/html");
  for (const path of ["/package.json", "/%2e%2e/package.json", "/.nojekyll", "/daria-content"]) {
    const response = await request(path);
    expect(response.status).toBe(404);
    expect(await response.text()).toContain("Diese Seite gibt es nicht.");
  }
  expect((await request("/", "POST")).status).toBe(405);
});

function serve(port: string) {
  return Bun.spawn(["bun", "scripts/serve.ts"], {
    env: { ...process.env, PORT: port },
    stdout: "pipe",
    stderr: "pipe",
  });
}

test("without a chosen port the server takes the next free one and reports the endpoint", async () => {
  let blocker;
  try {
    blocker = Bun.serve({ hostname: "127.0.0.1", port: 8080, fetch: () => new Response("other") });
  } catch {
    // Another program on this machine already holds the port, which is the case under test.
  }
  // .env.example leaves PORT empty, which means no choice.
  const child = serve("");
  try {
    const { value } = await child.stdout.getReader().read();
    const started = new TextDecoder().decode(value).match(/ pid=(\d+) url=(\S+)/)!;
    expect(Number(started[1])).toBe(child.pid);
    expect(new URL(started[2]!).port).not.toBe("8080");
    expect(await (await fetch(started[2]!)).text()).toContain("<title>Daria Homberg");
  } finally {
    child.kill();
    await blocker?.stop(true);
  }
});

test("a chosen port that is taken fails with a one-line reason", async () => {
  const child = serve(String(server.port));
  expect(await child.exited).toBe(1);
  expect(await new Response(child.stderr).text()).toMatch(
    new RegExp(`^\\S+Z ERROR server.failed Port ${server.port} is in use\\n$`),
  );
});
