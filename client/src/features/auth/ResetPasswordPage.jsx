import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { PasswordInput, PasswordStrengthBar, Button, FixItLogo } from "../../components/ui";

const REQS = [
  { label: "At least 8 characters", test: (p) => p.length >= 8 },
  { label: "One uppercase letter", test: (p) => /[A-Z]/.test(p) },
  { label: "One number", test: (p) => /[0-9]/.test(p) },
  { label: "One special character", test: (p) => /[^A-Za-z0-9]/.test(p) },
];

const ResetPasswordPage = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const e2 = {};
    if (!password || password.length < 8) e2.password = "Password must be at least 8 characters";
    if (password !== confirm) e2.confirm = "Passwords don't match";
    if (Object.keys(e2).length) { setErrors(e2); return; }
    setErrors({});
    // TODO: call reset-password API
    setSuccess(true);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-12">
      <div className="mb-8">
        <FixItLogo size="lg" />
      </div>

      <div className="auth-card w-full max-w-sm">
        {!success ? (
          <>
            <div className="flex justify-center mb-5">
              <div className="w-14 h-14 bg-brand-orange-light rounded-full flex items-center justify-center text-2xl">🔒</div>
            </div>
            <h1 className="font-heading font-bold text-2xl text-center text-text-primary">Reset Your Password</h1>
            <p className="text-text-muted text-sm text-center mt-2 mb-6">Enter your new password below.</p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <PasswordInput
                  label="New Password" id="new-pass" placeholder="Enter new password"
                  value={password} onChange={(e) => setPassword(e.target.value)}
                  error={errors.password}
                />
                <PasswordStrengthBar password={password} />
              </div>
              <PasswordInput
                label="Confirm Password" id="conf-pass" placeholder="Re-enter password"
                value={confirm} onChange={(e) => setConfirm(e.target.value)}
                error={errors.confirm}
              />

              {/* Requirements checklist */}
              {password && (
                <ul className="space-y-1 mt-1">
                  {REQS.map((r) => (
                    <li key={r.label} className="flex items-center gap-2 text-xs">
                      <span className={r.test(password) ? "text-success" : "text-text-placeholder"}>
                        {r.test(password) ? "✓" : "○"}
                      </span>
                      <span className={r.test(password) ? "text-text-primary" : "text-text-placeholder"}>
                        {r.label}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              <Button type="submit">Reset Password</Button>
            </form>
          </>
        ) : (
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 size={32} className="text-success" />
            </div>
            <h2 className="font-heading font-bold text-2xl text-text-primary">Password Changed!</h2>
            <p className="text-text-muted text-sm mt-2 mb-6">Your password has been successfully updated.</p>
            <button
              className="btn-navy"
              onClick={() => navigate("/login")}
            >
              Sign In with New Password
            </button>
          </div>
        )}

        {!success && (
          <Link to="/login" className="block text-center text-sm text-text-muted hover:text-brand-orange mt-5">
            ← Back to Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default ResetPasswordPage;
