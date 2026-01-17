'use client';

import CompetitionForm from "@/components/CompetitionForm";
import { useCompetitionController } from "@/components/controller/useCompetitionController";

export default function CompetitionPage() {
  const { submit, loading, error, success } = useCompetitionController();

  return (
    <CompetitionForm
      onSubmit={submit}
      loading={loading}
      error={error}
      success={success}
    />
  );
}
