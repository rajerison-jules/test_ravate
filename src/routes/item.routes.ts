import { FastifyInstance } from "fastify";
import { getItems, createItem } from "../controllers/item.controller";

export default async function itemRoutes(app: FastifyInstance) {
  app.get("/", getItems);
  app.post("/", createItem);
}
