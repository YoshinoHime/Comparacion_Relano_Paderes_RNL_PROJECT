import type { FC } from "react";

interface SubmitButtonProps {
  label?: string;
  title?: string;
  loading?: boolean;
  loadingLabel?: string;
  className?: string;
  disabled?: boolean;
}

const SubmitButton: FC<SubmitButtonProps> = ({
  label,
  title,
  loading = false,
  loadingLabel = "Loading...",
  className = "",
  disabled = false,
}) => {
  const text = title || label || "Submit";

  return (
    <button
      type="submit"
      disabled={loading || disabled}
      className={`btn-primary disabled:opacity-60 disabled:cursor-not-allowed ${className}`}
    >
      {loading ? loadingLabel : text}
    </button>
  );
};

export default SubmitButton;
