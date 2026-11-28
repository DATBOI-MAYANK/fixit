import { useState, useEffect, useRef, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { OtpInput, Button, FixItLogo } from "../../components/ui";
import {
  selectUser,
  sendEmailOtp,
  verifyEmailOtp,
  logoutUser,
} from "./authSlice";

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
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const user = useSelector(selectUser);

  const isEmail = type === "email";
  const target = isEmail
    ? user?.email || location.state?.contact || ""
    : user?.phone || location.state?.contact || "+91 98765 ****";

  const [otp, setOtp] = useState(Array(6).fill(""));
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [count, resetCount] = useCountdown(60);
  const initialSentRef = useRef(false);

  const masked = isEmail && target
    ? target.replace(/^(.{2})(.+)(@.+)$/, (_, a, b, c) => a + "**" + c)
    : target;

  const triggerSendOtp = useCallback(async () => {
    if (!isEmail) return;
    setError("");
    setInfo("");
    setSending(true);
    const result = await dispatch(sendEmailOtp());
    setSending(false);

    if (sendEmailOtp.fulfilled.match(result)) {
      setInfo("Verification code sent to your email.");
      resetCount();
    } else {
      setError(result.payload?.message || "Failed to send verification OTP");
    }
  }, [dispatch, isEmail, resetCount]);

  useEffect(() => {
    if (!isEmail || !user || user.isEmailVerified || initialSentRef.current) return;
    initialSentRef.current = true;
    triggerSendOtp();
  }, [isEmail, user, triggerSendOtp]);

  const handleVerify = async (e) => {
    e.preventDefault();
    const code = otp.join("");
    if (code.length < 6) {
      setError("Please enter the full 6-digit code");
      return;
    }

    if (!isEmail) {
      setError("Phone verification is not available yet.");
      return;
    }

    setError("");
    setInfo("");
    setLoading(true);
    const result = await dispatch(verifyEmailOtp(code));
    setLoading(false);

    if (verifyEmailOtp.fulfilled.match(result)) {
      navigate("/dashboard", { replace: true });
    } else {
      const msg = result.payload?.message || "Invalid OTP";
      setError(msg);
      if (msg.toLowerCase().includes("expired") || msg.toLowerCase().includes("maximum")) {
        setOtp(Array(6).fill(""));
      }
    }
  };

  const handleSwitchAccount = async () => {
    await dispatch(logoutUser());
    navigate("/login", { replace: true });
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
          {sending ? "Sending a 6-digit code to" : "We've sent a 6-digit code to"}
        </p>
        <p className="font-bold text-text-primary text-sm mt-1">{masked}</p>

        <form onSubmit={handleVerify} className="mt-6 flex flex-col gap-5">
          <OtpInput value={otp} onChange={setOtp} />
          {error && <p className="text-xs text-error">⚠ {error}</p>}
          {info && !error && <p className="text-xs text-success">✓ {info}</p>}

          <Button
            type="submit"
            variant={isEmail ? "primary" : "navy"}
            loading={loading}
            disabled={sending}
          >
            {isEmail ? "Verify Email" : "Verify Phone"}
          </Button>
        </form>

        {/* Resend */}
        <div className="mt-5 text-sm text-text-muted">
          {count > 0 ? (
            <p>
              Resend OTP in{" "}
              <span className="font-semibold text-text-primary">
                0:{count.toString().padStart(2, "0")}
              </span>
            </p>
          ) : (
            <button
              type="button"
              disabled={sending}
              onClick={triggerSendOtp}
              className="text-brand-orange font-semibold hover:underline disabled:opacity-50"
            >
              {sending ? "Sending..." : "Resend OTP"}
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={handleSwitchAccount}
          className="block w-full text-center text-xs text-text-muted hover:text-brand-orange mt-4"
        >
          {isEmail ? "Use a different account" : "Change Phone Number"}
        </button>
      </div>
    </div>
  );
};

export const EmailVerifyPage = () => <OtpVerifyPage type="email" />;
export const PhoneVerifyPage = () => <OtpVerifyPage type="phone" />;
export default OtpVerifyPage;
