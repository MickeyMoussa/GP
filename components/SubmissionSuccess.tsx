<<<<<<< HEAD:features/competition/components/SubmissionSuccess.tsx
'use client';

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
        onClick={(e) => e.stopPropagation()} 
      >
        <img
=======
import Image from 'next/image';

export default function SubmissionSuccess() {
  return (
    <div className="
      fixed inset-0 z-50
      flex items-center justify-center
    ">
      <div className="
        absolute inset-0
        bg-black/60
        backdrop-blur-sm
      " />

      <div className="
        relative z-10
        glass-box rounded-3xl
        p-10
        text-center
        space-y-6
        max-w-md w-full
        text-white
      ">
        <Image
>>>>>>> ae9657d8b4e6e3368a7726bce4bf5168ee19263a:components/SubmissionSuccess.tsx
          src="/logo.png"
          alt="Event Logo"
          width={160}
          height={160}
          className="mx-auto w-40 h-auto"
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
