import { CompetitionRepository } from "./CompetitionRepository";
import { CompetitionFormData } from "../types/CompetitionFormData";
import { supabase } from "../../../lib/supabase"; 

export class CompetitionDbRepository implements CompetitionRepository {
  async create(data: CompetitionFormData): Promise<void> {
    const { error } = await supabase
      .from("competition_registrations")
      .insert({
        full_name: data.fullName,
        gender: data.gender,
        phone: data.phone,
        email: data.email,
        city: data.city,
        discord: data.discord,
        competitions: data.competitions, // jsonb
        team_name: data.teamName || null,
        is_leader: data.isLeader === "yes",
        
      });

    if (error) {
      console.error("Supabase insert error:", error);
      throw error;
    }
  }
}
