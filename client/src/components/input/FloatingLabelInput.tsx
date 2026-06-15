import type { ChangeEvent, FC } from "react";

interface FloatingLabelInputProps {
  label: string;
  type?: "text" | "date" | "password" | "email" | "number";
  name?: string;
  value?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  autoFocus?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  errors?: string[];
  error?: string;
}

const FloatingLabelInput: FC<FloatingLabelInputProps> = ({
  label,
  type = "text",
  name = label.toLowerCase().replace(/\s+/g, "_"),
  value,
  onChange,
  required,
  autoFocus,
  disabled,
  readonly,
  errors,
  error,
}) => {
  const errorMsg = error || (errors && errors[0]);

  return (
    <div className="relative mb-1">
      <input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className="input-field block pt-5 pb-2 peer"
        placeholder=" "
        required={required}
        autoFocus={autoFocus}
        disabled={disabled}
        readOnly={readonly}
      />
      <label
        htmlFor={name}
        className="absolute text-sm text-coffee-muted duration-300 transform -translate-y-3 scale-75 top-3 z-10 origin-[0] bg-white px-2 start-2 peer-focus:text-coffee-primary peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-3 peer-focus:scale-75 peer-focus:-translate-y-3"
      >
        {label}
        {required && <span className="text-coffee-danger ml-1">*</span>}
      </label>
      {errorMsg && <p className="text-coffee-danger text-xs mt-1">{errorMsg}</p>}
    </div>
  );
};

export default FloatingLabelInput;
