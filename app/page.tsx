'use client';

import CompetitionForm from "@/features/competition/components/CompetitionForm";
import { useCompetitionController } from "@/features/competition/controller/useCompetitionController";

export default function CompetitionPage() {
  const { submit, loading, error } = useCompetitionController();

  return (
    <CompetitionForm
      onSubmit={submit}
      loading={loading}
      error={error}
    />
  );
}