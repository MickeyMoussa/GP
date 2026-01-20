import MinimalNavBar from "@/components/MinimalNavBar";
import { supabaseServer } from "@/lib/supabaseServer";

export const dynamic = "force-dynamic";

type SubmissionRecord = Record<string, string | number | boolean | null | undefined>;

type MemberSummary = {
  index: number;
  fullName: string | null;
  studentId: string | null;
  nationalId: string | null;
  personalEmail: string | null;
  kfupmEmail: string | null;
  mobile: string | null;
  school: string | null;
  standing: string | null;
};

const TRACK_LABELS: Record<string, string> = {
  gamification: "Gamification",
  marketing: "Marketing & Monetization",
  ai: "AI & Data Analysis",
};

const TRACK_STYLES: Record<string, string> = {
  gamification: "border-emerald-400/40 bg-emerald-500/15 text-emerald-200",
  marketing: "border-amber-400/40 bg-amber-500/15 text-amber-200",
  ai: "border-cyan-400/40 bg-cyan-500/15 text-cyan-200",
  other: "border-white/20 bg-white/10 text-white/80",
};

const toText = (value: unknown) => {
  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed.length ? trimmed : null;
  }
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return null;
};

const formatDate = (value: unknown) => {
  const raw = typeof value === "string" || value instanceof Date ? new Date(value) : null;
  if (!raw || Number.isNaN(raw.getTime())) return "Unknown date";
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(raw);
};

const getIdeaBrief = (row: SubmissionRecord) =>
  toText(row.idea_brief) ||
  toText(row["Brief explanation of your idea/project concept:"]) ||
  null;

const getMembers = (row: SubmissionRecord): MemberSummary[] => {
  const members: MemberSummary[] = [];
  for (let i = 1; i <= 4; i += 1) {
    const member: MemberSummary = {
      index: i,
      fullName: toText(row[`m${i}_full_name`]),
      studentId: toText(row[`m${i}_student_id`]),
      nationalId: toText(row[`m${i}_national_id`]),
      personalEmail: toText(row[`m${i}_personal_email`]),
      kfupmEmail: toText(row[`m${i}_kfupm_email`]),
      mobile: toText(row[`m${i}_mobile`]),
      school: toText(row[`m${i}_school`]),
      standing: toText(row[`m${i}_standing`]),
    };

    const hasValues = Object.values(member).some(
      (value) => typeof value === "string" && value.length > 0
    );

    if (hasValues) members.push(member);
  }
  return members;
};

const getTrackMeta = (track: string | null) => {
  const key = track && TRACK_LABELS[track] ? track : "other";
  return {
    label: track ? TRACK_LABELS[track] ?? track : "Other",
    className: TRACK_STYLES[key] ?? TRACK_STYLES.other,
  };
};

const fetchSubmissions = async () => {
  const { data, error } = await supabaseServer
    .from("hackathon_submissions")
    .select("*")
    .order("created_at", { ascending: false });

  return {
    data: (data as SubmissionRecord[]) ?? [],
    error,
  };
};

export default async function HackathonSubmissionsPage() {
  const { data, error } = await fetchSubmissions();
  const total = data.length;
  const trackCounts = data.reduce<Record<string, number>>((acc, row) => {
    const track = toText(row.track) ?? "other";
    acc[track] = (acc[track] ?? 0) + 1;
    return acc;
  }, {});

  const summaryTracks = [
    { key: "gamification", label: "Gamification" },
    { key: "marketing", label: "Marketing & Monetization" },
    { key: "ai", label: "AI & Data Analysis" },
  ];
  const knownCount = summaryTracks.reduce(
    (sum, track) => sum + (trackCounts[track.key] ?? 0),
    0
  );
  const otherCount = total - knownCount;

  return (
    <main className="relative min-h-screen text-white bg-subtle-glow overflow-x-hidden" dir="ltr">
      <div className="fixed inset-0 bg-main-gradient z-0" />
      <MinimalNavBar />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="mx-auto max-w-6xl space-y-10">
          <header className="flex flex-col gap-4 text-center">
            <span className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-white/70">
              Hackathon
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
              Hackathon Submissions
            </h1>
            <p className="text-base sm:text-lg text-white/70 max-w-2xl mx-auto">
              Live snapshot of entries captured from the hackathon registration form.
            </p>
          </header>

          <section className="grid gap-4 md:grid-cols-[1.2fr_2fr]">
            <div className="rounded-2xl border border-white/10 bg-black/70 p-6 shadow-[0_20px_70px_-40px_rgba(236,1,68,0.45)]">
              <p className="text-xs uppercase tracking-[0.3em] text-white/50">Total</p>
              <div className="mt-3 text-4xl font-black text-white">{total}</div>
              <p className="mt-2 text-sm text-white/60">Submissions received</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/60 p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-white/50">Tracks</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {summaryTracks.map((track) => {
                  const count = trackCounts[track.key] ?? 0;
                  const style = TRACK_STYLES[track.key] ?? TRACK_STYLES.other;
                  return (
                    <div
                      key={track.key}
                      className={`flex items-center gap-3 rounded-full border px-4 py-2 text-sm font-semibold ${style}`}
                    >
                      <span>{track.label}</span>
                      <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs font-semibold text-white/80">
                        {count}
                      </span>
                    </div>
                  );
                })}
                {otherCount > 0 && (
                  <div className={`flex items-center gap-3 rounded-full border px-4 py-2 text-sm font-semibold ${TRACK_STYLES.other}`}>
                    <span>Other</span>
                    <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs font-semibold text-white/80">
                      {otherCount}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </section>

          {error && (
            <div className="rounded-2xl border border-rose-500/40 bg-rose-500/10 px-5 py-4 text-sm text-rose-200">
              Failed to load submissions: {error.message}
            </div>
          )}

          {!error && total === 0 && (
            <div className="rounded-2xl border border-white/10 bg-black/60 px-5 py-10 text-center text-sm text-white/70">
              No submissions yet.
            </div>
          )}

          <div className="space-y-6">
            {data.map((submission, index) => {
              const track = toText(submission.track);
              const trackMeta = getTrackMeta(track);
              const members = getMembers(submission);
              const ideaBrief = getIdeaBrief(submission);
              const teamName = toText(submission.team_name);
              const createdAt = formatDate(submission.created_at);
              const reason = toText(submission.reason);
              const idea = toText(submission.idea);
              const whyYou = toText(submission.why_you);
              const skills = toText(submission.skills);
              const tools = toText(submission.tools);
              const experience = toText(submission.experience);
              const hasTeam = submission.has_team === false ? "No team" : "Has team";

              return (
                <article
                  key={`${submission.id ?? "row"}-${index}`}
                  className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#1d0c15]/90 via-[#140a12]/95 to-[#0f070d]/95 p-6 shadow-[0_25px_90px_-55px_rgba(236,1,68,0.6)]"
                >
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.25em] text-white/60">
                        <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-semibold">
                          Submission {total - index}
                        </span>
                        <span className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${trackMeta.className}`}>
                          {trackMeta.label}
                        </span>
                        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-semibold text-white/70">
                          {hasTeam}
                        </span>
                      </div>
                      <h2 className="text-2xl font-bold text-white">
                        {teamName ?? "Untitled team"}
                      </h2>
                      <p className="text-xs text-white/50">Submitted {createdAt}</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-xs text-white/60">
                      Track ID: {track ?? "Unknown"}
                    </div>
                  </div>

                  <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                    <div className="space-y-4">
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-xs uppercase tracking-[0.2em] text-white/50">Idea</p>
                        <p className="mt-2 whitespace-pre-wrap text-sm text-white/80">
                          {idea ?? ideaBrief ?? "No idea description provided."}
                        </p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-xs uppercase tracking-[0.2em] text-white/50">Why this team</p>
                        <p className="mt-2 whitespace-pre-wrap text-sm text-white/80">
                          {whyYou ?? reason ?? "No response provided."}
                        </p>
                      </div>
                    </div>

                    <div className="grid gap-4">
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-xs uppercase tracking-[0.2em] text-white/50">Skills</p>
                        <p className="mt-2 text-sm text-white/80">{skills ?? "Not listed"}</p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-xs uppercase tracking-[0.2em] text-white/50">Tools</p>
                        <p className="mt-2 text-sm text-white/80">{tools ?? "Not listed"}</p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-xs uppercase tracking-[0.2em] text-white/50">Experience</p>
                        <p className="mt-2 text-sm text-white/80">
                          {experience ?? "Not listed"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-white/50">
                      <span>Members</span>
                      <span>{members.length} listed</span>
                    </div>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {members.length === 0 && (
                        <div className="rounded-2xl border border-dashed border-white/15 bg-white/5 p-4 text-sm text-white/60">
                          No member details provided.
                        </div>
                      )}
                      {members.map((member) => (
                        <div
                          key={`member-${index}-${member.index}`}
                          className="rounded-2xl border border-white/10 bg-black/40 p-4"
                        >
                          <p className="text-xs uppercase tracking-[0.2em] text-white/50">
                            Member {member.index}
                          </p>
                          <p className="mt-2 text-base font-semibold text-white">
                            {member.fullName ?? "Unnamed member"}
                          </p>
                          <div className="mt-3 space-y-1 text-xs text-white/70">
                            <p>Student ID: {member.studentId ?? "N/A"}</p>
                            <p>National ID: {member.nationalId ?? "N/A"}</p>
                            <p>Email: {member.kfupmEmail ?? member.personalEmail ?? "N/A"}</p>
                            <p>Mobile: {member.mobile ?? "N/A"}</p>
                            <p>School: {member.school ?? "N/A"}</p>
                            <p>Standing: {member.standing ?? "N/A"}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
