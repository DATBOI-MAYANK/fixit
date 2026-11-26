import { Home, Wrench } from "lucide-react";

const FixItLogo = ({ variant = "dark", size = "md" }) => {
  const textClass =
    variant === "light" ? "text-white" : "text-brand-navy";
  const tagClass =
    variant === "light" ? "text-brand-orange" : "text-brand-orange";
  const sizeMap = { sm: "text-xl", md: "text-2xl", lg: "text-3xl" };

  return (
    <div className="flex flex-col">
      <div className={`flex items-center gap-2 font-heading font-bold ${sizeMap[size]} ${textClass}`}>
        <div className="flex items-center justify-center w-8 h-8 bg-brand-orange rounded-lg">
          <Home size={16} className="text-white" strokeWidth={2.5} />
        </div>
        <span>FixIt</span>
      </div>
      <span className={`text-xs italic mt-0.5 ml-10 ${tagClass}`}>
        Your Home, Our Responsibility.
      </span>
    </div>
  );
};

export default FixItLogo;
