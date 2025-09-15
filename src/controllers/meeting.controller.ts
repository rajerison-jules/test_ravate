import { FastifyRequest, FastifyReply } from "fastify";
import { addMinutes, isWithinInterval, parseISO, format } from "date-fns";

interface TimeSlot {
  start: string;
  end: string;
}

interface Participant {
  name: string;
  availability: TimeSlot[];
}

interface MeetingRequest {
  durationRequestedInMn: number;
  participants: Participant[];
}

interface MeetingSlot {
  start: string;
  end: string;
  attendees: string[];
}

interface TimeInterval {
  start: Date;
  end: Date;
}

class MeetingController {
  private readonly GRANULARITY_MINUTES = 30;

  async findMeetingSlots(
    request: FastifyRequest<{ Body: MeetingRequest }>,
    reply: FastifyReply
  ): Promise<MeetingSlot[]> {
    try {
      const { durationRequestedInMn, participants } = request.body;

      this.validateRequest(durationRequestedInMn, participants);

      const possibleSlots = this.generateTimeSlots(
        participants,
        durationRequestedInMn
      );

      const commonSlots = this.findCommonTimeSlots(
        possibleSlots,
        participants,
        durationRequestedInMn
      );

      return this.sortSlots(commonSlots);
    } catch (error: any) {
      request.log.error(error);

      if (error.statusCode) {
        reply.status(error.statusCode);
      } else {
        reply.status(500);
      }

      throw error;
    }
  }

  private validateRequest(duration: number, participants: Participant[]): void {
    if (!duration || duration <= 0) {
      const error: any = new Error("Duration must be a positive number");
      error.statusCode = 400;
      throw error;
    }

    if (!participants || participants.length < 2) {
      const error: any = new Error("At least 2 participants are required");
      error.statusCode = 400;
      throw error;
    }

    participants.forEach((participant, index) => {
      if (
        !participant.name ||
        !participant.availability ||
        participant.availability.length === 0
      ) {
        const error: any = new Error(
          `Participant ${index + 1} must have a name and availability`
        );
        error.statusCode = 400;
        throw error;
      }

      participant.availability.forEach((slot, slotIndex) => {
        try {
          const start = parseISO(slot.start);
          const end = parseISO(slot.end);

          if (start >= end) {
            const error: any = new Error(
              `Invalid time slot for ${participant.name}: start must be before end`
            );
            error.statusCode = 400;
            throw error;
          }
        } catch (parseError) {
          const error: any = new Error(
            `Invalid date format for ${participant.name}, slot ${slotIndex + 1}`
          );
          error.statusCode = 400;
          throw error;
        }
      });
    });
  }

  private generateTimeSlots(
    participants: Participant[],
    duration: number
  ): Date[] {
    const allSlotStarts = new Set<number>();

    participants.forEach((participant) => {
      participant.availability.forEach((availability) => {
        const startTime = parseISO(availability.start);
        const endTime = parseISO(availability.end);

        let currentTime = startTime;

        while (addMinutes(currentTime, duration) <= endTime) {
          allSlotStarts.add(currentTime.getTime());
          currentTime = addMinutes(currentTime, this.GRANULARITY_MINUTES);
        }
      });
    });

    return Array.from(allSlotStarts)
      .map((timestamp) => new Date(timestamp))
      .sort((a, b) => a.getTime() - b.getTime());
  }

  private findCommonTimeSlots(
    possibleSlots: Date[],
    participants: Participant[],
    duration: number
  ): MeetingSlot[] {
    const commonSlots: MeetingSlot[] = [];

    possibleSlots.forEach((slotStart) => {
      const slotEnd = addMinutes(slotStart, duration);
      const availableParticipants: string[] = [];

      participants.forEach((participant) => {
        if (this.isParticipantAvailable(participant, slotStart, slotEnd)) {
          availableParticipants.push(participant.name);
        }
      });

      if (availableParticipants.length >= 2) {
        commonSlots.push({
          start: format(slotStart, "yyyy-MM-dd'T'HH:mm:ss"),
          end: format(slotEnd, "yyyy-MM-dd'T'HH:mm:ss"),
          attendees: availableParticipants,
        });
      }
    });

    return commonSlots;
  }

  private isParticipantAvailable(
    participant: Participant,
    meetingStart: Date,
    meetingEnd: Date
  ): boolean {
    return participant.availability.some((availability) => {
      const availStart = parseISO(availability.start);
      const availEnd = parseISO(availability.end);

      return meetingStart >= availStart && meetingEnd <= availEnd;
    });
  }

  private sortSlots(slots: MeetingSlot[]): MeetingSlot[] {
    return slots.sort((a, b) => {
      if (b.attendees.length !== a.attendees.length) {
        return b.attendees.length - a.attendees.length;
      }

      const dateA = parseISO(a.start);
      const dateB = parseISO(b.start);
      return dateA.getTime() - dateB.getTime();
    });
  }
}

export default new MeetingController();
