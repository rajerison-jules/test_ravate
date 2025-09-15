import { FastifyReply, FastifyRequest } from "fastify";

let items: { id: number; name: string }[] = [
  { id: 1, name: "First item" },
  { id: 2, name: "Second item" },
];

export const getItems = async (req: FastifyRequest, reply: FastifyReply) => {
  return items;
};

export const createItem = async (
  req: FastifyRequest<{ Body: { name: string } }>,
  reply: FastifyReply
) => {
  const { name } = req.body;
  if (!name) {
    return reply.status(400).send({ error: "Name is required" });
  }

  const newItem = { id: items.length + 1, name };
  items.push(newItem);

  reply.status(201).send(newItem);
};
