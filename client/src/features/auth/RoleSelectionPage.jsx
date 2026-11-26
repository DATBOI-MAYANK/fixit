import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Users, Wrench, CheckCircle2 } from "lucide-react";
import { setSelectedRole } from "./authSlice";
import { FixItLogo } from "../../components/ui";

const ROLES = [
  {
    id: "customer",
    icon: "🏠",
    title: "I need home services",
    desc: "Find trusted professionals and book services for your home.",
    features: ["Instant Booking", "Verified Pros", "Secure Payments"],
    cta: "Continue as Customer",
    btnClass: "btn-primary",
    selectedClass: "border-brand-orange bg-brand-orange-light",
    badgeClass: "bg-brand-orange",
  },
  {
    id: "provider",
    icon: "🔧",
    title: "I provide services",
    desc: "Grow your business and connect with thousands of customers.",
    features: ["More Clients", "Flexible Work", "Grow Business"],
    cta: "Join as Professional",
    btnClass: "btn-navy",
    selectedClass: "border-brand-navy bg-brand-navy-light",
    badgeClass: "bg-brand-navy",
  },
];

const RoleSelectionPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSelect = (roleId) => {
    dispatch(setSelectedRole(roleId));
    if (roleId === "customer") navigate("/register/customer");
    else navigate("/register/provider");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-12">
      {/* Logo */}
      <div className="mb-8">
        <FixItLogo size="lg" />
      </div>

      <h1 className="font-heading font-bold text-3xl text-text-primary text-center">
        Join the FixIt Community
      </h1>
      <p className="text-text-muted text-lg mt-3 text-center">
        How would you like to use FixIt?
      </p>

      {/* Role cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10 w-full max-w-2xl">
        {ROLES.map((role) => (
          <div
            key={role.id}
            onClick={() => handleSelect(role.id)}
            className={`bg-white rounded-2xl border-2 border-border shadow-card p-8 cursor-pointer
                        transition-all duration-200 hover:-translate-y-1 hover:shadow-card-hover
                        hover:border-opacity-80 group flex flex-col`}
          >
            {/* Emoji */}
            <div className="text-5xl mb-4 text-center">{role.icon}</div>

            {/* Text */}
            <h2 className="font-heading font-bold text-xl text-text-primary text-center">
              {role.title}
            </h2>
            <p className="text-text-muted text-sm text-center mt-2 leading-relaxed">
              {role.desc}
            </p>

            {/* Features */}
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              {role.features.map((f) => (
                <span
                  key={f}
                  className="flex items-center gap-1 text-xs text-text-muted bg-background px-2.5 py-1 rounded-full border border-border"
                >
                  <CheckCircle2 size={12} className="text-success" />
                  {f}
                </span>
              ))}
            </div>

            {/* CTA */}
            <button className={`${role.btnClass} mt-6`}>{role.cta}</button>
          </div>
        ))}
      </div>

      <p className="text-center text-sm text-text-muted mt-8">
        Already have an account?{" "}
        <Link to="/login" className="text-brand-orange font-semibold hover:underline">
          Login
        </Link>
      </p>
      <p className="text-xs text-text-placeholder mt-2 text-center">
        Free to join. No hidden fees. Trusted by 50,000+ users.
      </p>
    </div>
  );
};

export default RoleSelectionPage;
