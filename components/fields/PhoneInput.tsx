'use client';

import { useCallback, useState, type ChangeEvent, type FocusEvent } from "react";
import clsx from "clsx";

type Props = {
  required?: boolean;
};

export default function PhoneInput({ required = true }: Props) {
  const [number, setNumber] = useState("");
  const [touched, setTouched] = useState(false);

  const isDigits = /^\d*$/.test(number);         
  const isValidLength = number.length === 9;     
  const emptyError = required && touched && number.trim() === "";
  const digitsError = touched && number.trim() !== "" && !isDigits;
  const lengthError = touched && isDigits && !isValidLength;

  const hasError = emptyError || digitsError || lengthError;

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      if (!touched) return;
      setNumber(e.target.value);
    },
    [touched]
  );

  const handleBlur = useCallback((e: FocusEvent<HTMLInputElement>) => {
    setNumber(e.currentTarget.value);
    setTouched(true);
  }, []);

  return (
    <div className="grid grid-cols-12 gap-4">
      
      <div className="col-span-3 input-underline">
        <input
          value="+966"
          disabled
          className="w-full bg-transparent outline-none py-2 text-left text-white/70 select-none"
        />
      </div>

      <div className={clsx(
        "col-span-9 input-underline",
        hasError && "input-underline--error"
      )}>
        <input
          type="text"
          inputMode="numeric"
          placeholder="Phone number"
          onChange={handleChange}
          onBlur={handleBlur}
          maxLength={9}
          className="w-full bg-transparent outline-none py-2 placeholder-white/40 text-left"
          required={required}
        />

       
        {emptyError && (
          <div className="input-error-text">Phone number is required.</div>
        )}

        {digitsError && (
          <div className="input-error-text">
            Numbers only are allowed.
          </div>
        )}

        {lengthError && (
          <div className="input-error-text">
             <b>5XXXXXXXX</b>
          </div>
        )}
      </div>
    </div>
  );
}
