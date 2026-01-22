import Link from "next/link";

type Props = {
  title: string;
  message: string;
  ctaLabel?: string;
  ctaHref?: string;
};

export default function ClosedPageNotice({
  title,
  message,
  ctaLabel = "Back to Home",
  ctaHref = "/",
}: Props) {
  return (
    <section className="py-24">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-white">{title}</h1>
        <p className="mt-4 text-base text-white/75 leading-relaxed">{message}</p>
        <div className="mt-8">
          <Link
            href={ctaHref}
            className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
