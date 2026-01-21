'use client';

import Image from 'next/image';

type Props = {
  onClose: () => void;
};

export default function SubmissionSuccess({ onClose }: Props) {
  return (
    <div
      className="
        fixed inset-0 z-50
        flex items-center justify-center
        cursor-pointer
      "
      onClick={onClose}
    >
      <div
        className="
          absolute inset-0
          bg-black/60
          backdrop-blur-sm
        "
      />

      <div
        className="
          relative z-10
          glass-box rounded-3xl
          p-10
          text-center
          space-y-6
          max-w-md w-full
          text-white
          cursor-default
        "
        onClick={(event) => event.stopPropagation()}
      >
        <Image
          src="/gaming-plus-kfupm-logo.png"
          alt="Gaming Plus"
          width={160}
          height={160}
          className="mx-auto h-auto w-40"
        />

        <h2 className="font-gaming text-2xl tracking-wider">
          Registration Successful!
        </h2>

        <p className="text-white/70">
          We’ve received your submission.<br />
          Now we’re waiting for your creativity 🎮✨
        </p>
      </div>
    </div>
  );
}
