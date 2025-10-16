import { Hono } from "hono";

const dndRoute = new Hono();

dndRoute.get("/dnd", (c) => {
  return c.json({ message: "is Word" });
});

export default dndRoute;
