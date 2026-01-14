'use client';

import EventRegistrationForm from "@/features/competition/components/EventRegistrationForm";
import { useEventRegistrationController } from "@/features/competition/controller/useEventRegistrationController";

export default function EventRegistrationPage() {
  const { submit, loading, error, success } =
    useEventRegistrationController();

  return (
    <EventRegistrationForm
      onSubmit={submit}
      loading={loading}
      error={error}
      success={success}
    />
  );
}
