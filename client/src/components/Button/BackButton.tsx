import type { FC } from "react";
import { useNavigate } from "react-router-dom";

interface BackButtonProps {
  label?: string;
  path?: string;
  className?: string;
}

const BackButton: FC<BackButtonProps> = ({
  label = "← Back",
  path,
  className = "",
}) => {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      onClick={() => (path ? navigate(path) : navigate(-1))}
      className={`px-4 py-2 bg-coffee-cream hover:bg-coffee-latte/30 text-coffee-dark text-sm font-medium rounded-lg ${className}`}
    >
      {label}
    </button>
  );
};

export default BackButton;
