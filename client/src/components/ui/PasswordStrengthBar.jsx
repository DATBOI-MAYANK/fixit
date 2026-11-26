const levels = [
  { label: "Weak", color: "bg-error", min: 1 },
  { label: "Fair", color: "bg-yellow-400", min: 2 },
  { label: "Good", color: "bg-blue-500", min: 3 },
  { label: "Strong", color: "bg-success", min: 4 },
];

export const getStrength = (password) => {
  let score = 0;
  if (!password) return 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return score;
};

const PasswordStrengthBar = ({ password }) => {
  const strength = getStrength(password);
  if (!password) return null;

  const level = levels[strength - 1] || levels[0];

  return (
    <div className="mt-1.5">
      <div className="flex gap-1 mb-1">
        {levels.map((l, i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-all duration-300 ${
              i < strength ? l.color : "bg-border"
            }`}
          />
        ))}
      </div>
      <p className="text-xs text-text-muted">
        Password strength:{" "}
        <span className="font-medium text-text-primary">{level.label}</span>
      </p>
    </div>
  );
};

export default PasswordStrengthBar;
