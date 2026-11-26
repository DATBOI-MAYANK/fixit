import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { OtpInput, Button, FixItLogo } from "../../components/ui";

const useCountdown = (initial = 60) => {
  const [count, setCount] = useState(initial);
  useEffect(() => {
    if (count <= 0) return;
    const t = setTimeout(() => setCount((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [count]);
  return [count, () => setCount(initial)];
};

const OtpVerifyPage = ({ type = "email" }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const isEmail = type === "email";
  const target = location.state?.contact || (isEmail ? "user@example.com" : "+91 98765 ****");

  const [otp, setOtp] = useState(Array(6).fill(""));
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [count, resetCount] = useCountdown(60);

  const masked = isEmail
    ? target.replace(/^(.{2})(.+)(@.+)$/, (_, a, b, c) => a + "**" + c)
    : target;

  const handleVerify = async (e) => {
    e.preventDefault();
    const code = otp.join("");
    if (code.length < 6) { setError("Please enter the full 6-digit code"); return; }
    setError("");
    setLoading(true);
    // TODO: call email/phone OTP verify API
    setTimeout(() => {
      setLoading(false);
      navigate(isEmail ? "/verify/phone" : "/dashboard");
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-12">
      <div className="mb-8">
        <FixItLogo size="lg" />
      </div>

      <div className="auth-card w-full max-w-sm text-center">
        {/* Icon */}
        <div className="flex justify-center mb-5">
          <div
            className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl
              ${isEmail ? "bg-brand-orange-light" : "bg-brand-navy-light"}`}
          >
            {isEmail ? "✉️" : "📱"}
          </div>
        </div>

        <h1 className="font-heading font-bold text-2xl text-text-primary">
          {isEmail ? "Verify Your Email" : "Verify Your Phone Number"}
        </h1>
        <p className="text-text-muted text-sm mt-2">
          We've sent a 6-digit code to
        </p>
        <p className="font-bold text-text-primary text-sm mt-1">{masked}</p>

        <form onSubmit={handleVerify} className="mt-6 flex flex-col gap-5">
          <OtpInput value={otp} onChange={setOtp} />
          {error && <p className="text-xs text-error">⚠ {error}</p>}

          <Button
            type="submit"
            variant={isEmail ? "primary" : "navy"}
            loading={loading}
          >
            {isEmail ? "Verify Email" : "Verify Phone"}
          </Button>
        </form>

        {/* Resend */}
        <div className="mt-5 text-sm text-text-muted">
          {count > 0 ? (
            <p>Resend OTP in <span className="font-semibold text-text-primary">0:{count.toString().padStart(2, "0")}</span></p>
          ) : (
            <button
              type="button"
              onClick={resetCount}
              className="text-brand-orange font-semibold hover:underline"
            >
              Resend OTP
            </button>
          )}
        </div>

        <Link
          to="/login"
          className="block text-center text-xs text-text-muted hover:text-brand-orange mt-4"
        >
          {isEmail ? "Change Email" : "Change Phone Number"}
        </Link>
      </div>
    </div>
  );
};

export const EmailVerifyPage = () => <OtpVerifyPage type="email" />;
export const PhoneVerifyPage = () => <OtpVerifyPage type="phone" />;
export default OtpVerifyPage;
