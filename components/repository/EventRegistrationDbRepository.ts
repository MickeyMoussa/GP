export type EventRegistrationData = {
  firstName?: string;
  lastName?: string;
  email: string;
  gender?: string;
  age?: string;
  study?: string;
  attendedFirst?: boolean | null;
  dates: string[];
  heardFrom: string;
};

export class EventRegistrationDbRepository {
  async create(data: EventRegistrationData): Promise<void> {
    const response = await fetch("/api/event-registration", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      let message = "Failed to submit event registration";
      try {
        const payload = (await response.json()) as { error?: string };
        if (payload?.error) {
          message = payload.error;
        }
      } catch {
        // Use the default message when response body is not JSON.
      }
      throw new Error(message);
    }
  }
}
