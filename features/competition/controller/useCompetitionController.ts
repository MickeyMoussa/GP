import { useState } from "react";
import { CompetitionFormData } from "../types/CompetitionFormData";
import { validateCompetition } from "./validateCompetition";
import { CompetitionService } from "../services/CompetitionService";
import { CompetitionDbRepository } from "../repository/CompetitionDbRepository";

export function useCompetitionController() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const service = new CompetitionService(
    new CompetitionDbRepository()
  );

  const submit = async (data: CompetitionFormData) => {
    const validationError = validateCompetition(data);

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      await service.submitCompetition(data);
      setSuccess(true);
    } catch (e) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return {
    submit,
    loading,
    error,
    success,
  };
}
