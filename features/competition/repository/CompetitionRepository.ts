import { CompetitionFormData } from "../types/CompetitionFormData";

export interface CompetitionRepository {
  create(data: CompetitionFormData): Promise<void>;
}
