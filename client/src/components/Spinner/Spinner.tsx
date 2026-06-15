import type { FC } from "react";

interface SpinnerProps {
  size?: "sm" | "md" | "lg";
}

const sizeClasses = {
  sm: "w-5 h-5 border-2",
  md: "w-8 h-8 border-2",
  lg: "w-12 h-12 border-4",
};

const Spinner: FC<SpinnerProps> = ({ size = "md" }) => {
  return (
    <div
      className={`${sizeClasses[size]} border-coffee-latte border-t-coffee-primary rounded-full animate-spin`}
      role="status"
      aria-label="Loading"
    />
  );
};

export default Spinner;
