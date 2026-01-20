import {
  EventRegistrationData,
  EventRegistrationDbRepository,
} from "@/components/repository/EventRegistrationDbRepository";

export class EventRegistrationService {
  constructor(
    private readonly repository = new EventRegistrationDbRepository()
  ) {}

  async register(data: EventRegistrationData): Promise<void> {
    await this.repository.create(data);
  }
}
