import fastify, { FastifyInstance } from "fastify";
import meetingRoutes from "./routes/meeting.routes";

const BuildApp = (): FastifyInstance => {
  const app = fastify({ logger: true });

  app.register(meetingRoutes, { prefix: "/api/meeting" });

  return app;
};

export default BuildApp;
