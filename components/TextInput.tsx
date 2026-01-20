'use client';

type Props = {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  textarea?: boolean;
  placeholder?: string;
  defaultValue?: string;
  disabled?: boolean;
};

export default function TextInput({
  label,
  name,
  type = "text",
  required = false,
  textarea = false,
  placeholder,
  defaultValue,
  disabled = false,
}: Props) {
  return (
    <div className="relative group">
      {/* Label */}
      <label className="block text-sm text-white/70 mb-2">
        {label}
        {required && (
          <span className="text-red-500 ml-1">*</span>
        )}
      </label>

      {/* Input / Textarea */}
      {textarea ? (
        <textarea
          name={name}
          required={required}
          rows={3}
          defaultValue={defaultValue}
          disabled={disabled}
          className="
            w-full bg-transparent text-white text-sm
            outline-none resize-none
            border-none
          "
        />
      ) : (
        <input
          type={type}
          name={name}
          required={required}
          placeholder={placeholder}
          defaultValue={defaultValue}
          disabled={disabled}
          className="
            w-full bg-transparent text-white text-sm
            outline-none border-none
            placeholder:text-white/40

          "
        />
      )}

      {/* Base line */}
      <span
        className="
          absolute left-0 bottom-0
          h-[1px] w-full
          bg-white/20
        "
      />

      {/* Animated focus line */}
      <span
        className="
          absolute left-1/2 bottom-0
          h-[2px] w-0
          bg-gradient-to-r from-fuchsia-500 to-pink-500
          transition-all duration-300 ease-out
          group-focus-within:left-0
          group-focus-within:w-full
        "
      />
    </div>
  );
}

