import { supabase } from "@/lib/supabase";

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
    const payload: Record<string, unknown> = {
      email: data.email,
      heard_from: data.heardFrom,
      attending_days: data.dates,
    };

    if (data.firstName) payload.first_name = data.firstName;
    if (data.lastName) payload.last_name = data.lastName;
    if (data.gender) payload.gender = data.gender;
    if (data.age) payload.age = data.age;
    if (data.study) payload.study = data.study;
    if (data.attendedFirst !== undefined) {
      payload.first_gamingPlus = data.attendedFirst;
    }

    const { error } = await supabase
      .from("visitors")
      .upsert(payload, { onConflict: "email" });

    if (error) {
      console.error("Supabase insert error:", error);
      throw error;
    }
  }
}
