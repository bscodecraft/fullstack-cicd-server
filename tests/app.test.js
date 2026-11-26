// Integration tests: send real HTTP requests to the Express app using supertest.
const request = require("supertest");
const app = require("../app");

describe("GET /", () => {
  test("returns a welcome message", async () => {
    const res = await request(app).get("/");
    expect(res.status).toBe(200);
    expect(res.body.message).toMatch(/Hello/);
  });
});

describe("GET /health", () => {
  test("reports ok", async () => {
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: "ok" });
  });
});

describe("GET /api/add", () => {
  test("adds two numbers", async () => {
    const res = await request(app).get("/api/add?a=2&b=3");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ result: 5 });
  });

  test("rejects missing or invalid numbers with 400", async () => {
    expect((await request(app).get("/api/add?a=2")).status).toBe(400);
    expect((await request(app).get("/api/add?a=x&b=1")).status).toBe(400);
  });
});

describe("POST /api/multiply", () => {
  test("multiplies two numbers", async () => {
    const res = await request(app).post("/api/multiply").send({ a: 4, b: 5 });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ result: 20 });
  });

  test("rejects a bad body with 400", async () => {
    const res = await request(app).post("/api/multiply").send({ a: "4" });
    expect(res.status).toBe(400);
  });
});

describe("unknown routes", () => {
  test("return 404", async () => {
    const res = await request(app).get("/does-not-exist");
    expect(res.status).toBe(404);
  });
});
