'use client';

import CompetitionForm from "@/nextjs-app/components/CompetitionForm";
import { useCompetitionController } from "@/features/competition/controller/useCompetitionController";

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