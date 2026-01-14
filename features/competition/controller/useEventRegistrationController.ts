'use client';

import { useState } from "react";
import { EventRegistrationService } from"@/features/competition/services/EventRegistrationService ";
import { EventRegistrationData } from "@/features/competition/repository/EventRegistrationDbRepository";

export function useEventRegistrationController() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const service = new EventRegistrationService();

  const submit = async (data: EventRegistrationData) => {
    try {
      setLoading(true);
      setError(null);
      setSuccess(false);

      await service.register(data);

      setSuccess(true);
    } catch (err) {
      setError("Failed to submit event registration");
    } finally {
      setLoading(false);
    }
  };

  return { submit, loading, error, success };
}
