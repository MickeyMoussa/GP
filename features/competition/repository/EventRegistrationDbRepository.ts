import { supabase } from "@/lib/supabase";

export type EventRegistrationData = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  dates: string[];
  accessibility?: string;
};

export class EventRegistrationDbRepository {
  async create(data: EventRegistrationData): Promise<void> {
    const { error } = await supabase
      .from("event_registrations")
      .insert({
        first_name: data.firstName,
        last_name: data.lastName,
        email: data.email,
        phone: data.phone,
        dates: data.dates,
        accessibility: data.accessibility,
      });

    if (error) {
      console.error("Supabase insert error:", error);
      throw error;
    }
  }
}
