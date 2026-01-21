'use client';

import EventRegistrationForm from "@/components/EventRegistrationForm";
import { useEventRegistrationController } from "@/components/controller/useEventRegistrationController";
import MinimalNavBar from "@/components/MinimalNavBar";

export default function EventRegistrationPage() {
  const { submit, loading, error, success } =
    useEventRegistrationController();

  return (
    <>
      <MinimalNavBar />
      <EventRegistrationForm
        onSubmit={submit}
        loading={loading}
        error={error}
        success={success}
      />
    </>
  );
}
