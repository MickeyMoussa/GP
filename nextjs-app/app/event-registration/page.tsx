'use client';

import EventRegistrationForm from "@/components/EventRegistrationForm";
import { useEventRegistrationController } from "@/components/controller/useEventRegistrationController";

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
