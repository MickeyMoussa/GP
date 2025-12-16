"use client";

type Props = {
  title: string;
  message: string;
  onReset: () => void;
};

export default function SuccessMessage({ title, message, onReset }: Props) {
  return (
    <div className="glass-box max-w-xl w-full p-10 rounded-3xl text-center space-y-6">

      <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-r from-fuchsia-500 to-rose-500"></div>

      <h1 className="text-2xl font-semibold text-white">
        {title}
      </h1>

      <p className="text-white/70 leading-relaxed">
        {message}
      </p>

      <button
        onClick={onReset}
        className="mt-4 px-6 py-3 bg-transparent border border-white/40 rounded-xl text-white hover:bg-white/10 transition"
      >
        Register another attendee
      </button>
    </div>
  );
}
