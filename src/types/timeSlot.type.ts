interface Config {
  port: number;
  host: string;
  apiPrefix: string;
  maxParticipants: number;
  defaultGranularity: number;
  maxDuration: number;
  minDuration: number;
  rateLimitMax: number;
  rateLimitWindow: number;
}

interface AvailabilitySlot {
  start: string;
  end: string;
}

interface Participant {
  name: string;
  availability: AvailabilitySlot[];
}

interface MeetingSlotRequest {
  durationRequestedInMn: number;
  participants: Participant[];
}

interface TimeSlot {
  start: Date;
  end: Date;
}

interface MeetingSlot {
  start: string;
  end: string;
  attendees: string[];
}

interface Availability {
  start: string;
  end: string;
}

interface Participant {
  name: string;
  availability: Availability[];
}

interface FindMeetingSlotsRequest {
  durationRequestedInMn: number;
  participants: Participant[];
}
