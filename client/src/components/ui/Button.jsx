import Spinner from "./Spinner";

const Button = ({
  children,
  variant = "primary",
  loading = false,
  disabled = false,
  type = "button",
  onClick,
  className = "",
}) => {
  const base = "btn-primary";
  const variants = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    navy: "btn-navy",
    outline:
      "w-full h-12 border-2 border-brand-orange text-brand-orange hover:bg-brand-orange-light font-semibold text-base rounded-lg transition-all duration-200 flex items-center justify-center gap-2",
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${variants[variant]} ${className}`}
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
};

export default Button;
