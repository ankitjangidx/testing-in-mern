import { describe, expect, it } from "@jest/globals";
import request from "supertest";
import { app } from "..";

describe("post /sum", () => {
  it("should return sum of two", async () => {
    const res = await request(app).post("/sum").send({
      a: 1,
      b: 2,
    });
    expect(res.statusCode).toBe(200);
    expect(res.body.ans).toBe(3);
  });
});
