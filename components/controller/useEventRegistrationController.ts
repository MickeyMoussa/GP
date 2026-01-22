'use client';

import { useState } from "react";
import { EventRegistrationService } from "@/components/services/EventRegistrationService";
import { EventRegistrationData } from "@/components/repository/EventRegistrationDbRepository";
import { useLanguage } from "@/hooks/useLanguage";

export function useEventRegistrationController() {
  const { language } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const submitErrorMessage =
    language === "ar" ? "تعذر إرسال تسجيل الفعالية." : "Failed to submit event registration";

  const service = new EventRegistrationService();

  const submit = async (data: EventRegistrationData) => {
    try {
      setLoading(true);
      setError(null);
      setSuccess(false);

      await service.register(data);

      setSuccess(true);
    } catch (err) {
      const message =
        err instanceof Error && err.message ? err.message : submitErrorMessage;
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return { submit, loading, error, success };
}
