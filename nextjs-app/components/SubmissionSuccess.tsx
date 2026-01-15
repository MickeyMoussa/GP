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
