import { CompetitionRepository } from "../repository/CompetitionRepository";
import { CompetitionFormData } from "../types/CompetitionFormData";

export class CompetitionService {
  constructor(private readonly repository: CompetitionRepository) {}

  async submitCompetition(data: CompetitionFormData): Promise<void> {
  

    await this.repository.create(data);
  }
}
