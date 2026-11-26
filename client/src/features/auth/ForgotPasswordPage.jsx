import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { InputField, Button, FormError, FixItLogo } from "../../components/ui";
import { clearError, selectIsLoading, selectAuthError } from "./authSlice";

const ForgotPasswordPage = () => {
  const dispatch = useDispatch();
  const isLoading = useSelector(selectIsLoading);
  const apiError = useSelector(selectAuthError);

  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => { dispatch(clearError()); }, [dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) { setError("Email is required"); return; }
    if (!/\S+@\S+\.\S+/.test(email)) { setError("Enter a valid email"); return; }
    setError("");
    // TODO: call backend forgot-password endpoint
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-12">
      <div className="mb-8">
        <FixItLogo size="lg" />
      </div>

      <div className="auth-card w-full max-w-sm">
        {!sent ? (
          <>
            <div className="flex justify-center mb-5">
              <div className="w-14 h-14 bg-brand-orange-light rounded-full flex items-center justify-center text-2xl">🔑</div>
            </div>
            <h1 className="font-heading font-bold text-2xl text-center text-text-primary">Forgot Password?</h1>
            <p className="text-text-muted text-sm text-center mt-2 mb-6">
              No worries! Enter your email and we'll send you a reset link.
            </p>
            <FormError message={apiError} />
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <InputField
                label="Email Address" id="forgot-email" type="email"
                placeholder="Enter your email" value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={Mail} error={error}
              />
              <Button type="submit" loading={isLoading}>Send Reset Link</Button>
            </form>
          </>
        ) : (
          <>
            <div className="flex justify-center mb-5">
              <div className="w-14 h-14 bg-brand-orange-light rounded-full flex items-center justify-center text-2xl animate-bounce">✉️</div>
            </div>
            <h1 className="font-heading font-bold text-2xl text-center text-text-primary">Check Your Email</h1>
            <p className="text-text-muted text-sm text-center mt-2 mb-6">
              We've sent a password reset link to <span className="font-bold text-text-primary">{email}</span>
            </p>
            <Button onClick={() => window.open("https://mail.google.com", "_blank")}>
              Open Email App
            </Button>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="w-full text-center text-sm text-text-muted hover:text-brand-orange mt-3"
            >
              Resend link
            </button>
          </>
        )}

        <Link
          to="/login"
          className="block text-center text-sm text-text-muted hover:text-brand-orange mt-5 transition-colors"
        >
          ← Back to Login
        </Link>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
