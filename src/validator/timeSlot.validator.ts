export const meetingRequestSchema = {
  type: "object",
  required: ["durationRequestedInMn", "participants"],
  properties: {
    durationRequestedInMn: {
      type: "number",
      minimum: 1,
      maximum: 480,
    },
    participants: {
      type: "array",
      minItems: 2,
      items: {
        type: "object",
        required: ["name", "availability"],
        properties: {
          name: {
            type: "string",
            minLength: 1,
          },
          availability: {
            type: "array",
            items: {
              type: "object",
              required: ["start", "end"],
              properties: {
                start: {
                  type: "string",
                  format: "date-time",
                },
                end: {
                  type: "string",
                  format: "date-time",
                },
              },
            },
          },
        },
      },
    },
  },
};
export const meetingResponseSchema = {
  type: "array",
  items: {
    type: "object",
    properties: {
      start: {
        type: "string",
        format: "date-time",
      },
      end: {
        type: "string",
        format: "date-time",
      },
      attendees: {
        type: "array",
        items: {
          type: "string",
        },
      },
    },
  },
};
