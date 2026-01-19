'use client';

import { useEffect, useState } from "react";
import EventRegistrationForm from "@/features/competition/components/EventRegistrationForm";
import { useEventRegistrationController } from "@/features/competition/controller/useEventRegistrationController";
import { supabase } from "@/lib/supabase"; // anon key (آمن للقراءة)

type InitialData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
};

export default function EventRegistrationPage() {
  const { submit, loading, error, success } =
    useEventRegistrationController();

  const [initialData, setInitialData] = useState<InitialData | undefined>(
    undefined
  );

  useEffect(() => {
    const loadUserData = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return; 

      const { data: profile } = await supabase
        .from("profiles") // ← غيّري الاسم حسب ليسجلوا فيه عشان يقرأ داتا
        .select("first_name, last_name, email, phone")
        .eq("id", user.id)
        .single();

      if (profile) {
        setInitialData({
          firstName: profile.first_name,
          lastName: profile.last_name,
          email: profile.email,
          phone: profile.phone,
        });
      }
    };

    loadUserData();
  }, []);

  return (
    <EventRegistrationForm
      onSubmit={submit}
      loading={loading}
      error={error}
      success={success}
      initialData={initialData}
    />
  );
}
