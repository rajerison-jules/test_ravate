import { FastifyInstance, FastifyPluginOptions } from "fastify";
import meetingController from "../controllers/meeting.controller";
import {
  meetingRequestSchema,
  meetingResponseSchema,
} from "../validator/timeSlot.validator";

async function meetingRoutes(
  app: FastifyInstance,
  options: FastifyPluginOptions
) {
  app.post(
    "/find-meeting-slots",
    {
      schema: {
        description:
          "Trouve les créneaux de réunion optimaux selon les disponibilités",
        tags: ["Meeting"],
        body: meetingRequestSchema,
        response: {
          200: meetingResponseSchema,
          400: {
            type: "object",
            properties: {
              error: { type: "string" },
              message: { type: "string" },
            },
          },
          500: {
            type: "object",
            properties: {
              error: { type: "string" },
              message: { type: "string" },
            },
          },
        },
      },
    },
    meetingController.findMeetingSlots.bind(meetingController)
  );

  app.get(
    "/health",
    {
      schema: {
        description: "Vérification de l'état de l'API",
        tags: ["Health"],
        response: {
          200: {
            type: "object",
            properties: {
              status: { type: "string" },
              timestamp: { type: "string" },
            },
          },
        },
      },
    },
    async (request, reply) => {
      return {
        status: "OK",
        timestamp: new Date().toISOString(),
      };
    }
  );
}

export default meetingRoutes;
