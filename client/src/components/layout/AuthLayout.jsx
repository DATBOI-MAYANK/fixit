// Auth layout wrapper: hero panel (left) + form (right)
import AuthHeroPanel from "./AuthHeroPanel";

const AuthLayout = ({
  children,
  headline = "Your home deserves the best care.",
  subtitle = "Book trusted professionals for every home service, whenever you need them.",
}) => (
  <div className="min-h-screen flex">
    {/* Left — 45% hero */}
    <div className="w-[45%] flex-shrink-0">
      <AuthHeroPanel headline={headline} subtitle={subtitle} />
    </div>

    {/* Right — form */}
    <div className="flex-1 flex flex-col justify-center items-center px-6 py-12 bg-white overflow-y-auto">
      <div className="w-full max-w-[440px]">{children}</div>
    </div>
  </div>
);

export default AuthLayout;
