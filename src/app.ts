import fastify, { FastifyInstance } from "fastify";
import itemRoutes from "./routes/item.routes";

const BuildApp = (): FastifyInstance => {
  const app = fastify({ logger: true });

  app.register(itemRoutes, { prefix: "/api/items" });
  app.get("/health", async (request, reply) => {
    return { status: "ok" };
  });

  return app;
};

export default BuildApp;
