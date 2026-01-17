'use client';

type Props = {
  required?: boolean;
};

export default function PhoneInput({ required = false }: Props) {
  return (
    <div className="space-y-2">
      {/* Label */}
      <label className="block text-sm text-white/70">
        Mobile Number
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>

      {/* Inputs wrapper */}
      <div className="group flex gap-4">
        {/* Country code */}
        <div className="relative w-24">
        <input
        type="text"
        name="countryCode"
        defaultValue="+966"
        required={required}
        inputMode="tel"
        onInput={(e) => {
            const input = e.currentTarget;
            input.value = input.value.replace(/[^0-9+]/g, "");
        }}
        className="
            w-full bg-transparent text-white text-sm
            outline-none border-none text-center
        "
        />


          {/* base line */}
          <span className="absolute left-0 bottom-0 h-[1px] w-full bg-white/20" />

          {/* active line */}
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

        {/* Phone number */}
        <div className="relative flex-1">
       <input
        type="tel"
        name="phoneNumber"
        required={required}
        placeholder="5XXXXXXXX"
        inputMode="numeric"
        maxLength={9} 
        onInput={(e) => {
            const input = e.currentTarget;
            input.value = input.value.replace(/\D/g, "");
        }}
        className="
            w-full bg-transparent text-white text-sm
            outline-none border-none
            placeholder:text-white/40
        "
        />


          {/* base line */}
          <span className="absolute left-0 bottom-0 h-[1px] w-full bg-white/20" />

          {/* active line */}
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
      </div>
    </div>
  );
}
