import { useSelector, useDispatch } from "react-redux";
import { selectUser, selectIsAuthenticated, logoutUser } from "../../features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import { FixItLogo } from "../../components/ui";
import { LogOut } from "lucide-react";

const DashboardPage = () => {
  const user = useSelector(selectUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="bg-white border-b border-border px-6 py-4 flex items-center justify-between shadow-sm">
        <FixItLogo size="sm" />
        <div className="flex items-center gap-4">
          <span className="text-sm text-text-muted hidden sm:block">
            👋 Welcome, <strong className="text-text-primary">{user?.name}</strong>
          </span>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm text-text-muted hover:text-brand-orange transition-colors font-medium"
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 py-10">
        <div className="auth-card mb-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-brand-orange-light rounded-full flex items-center justify-center text-2xl font-bold text-brand-orange">
              {user?.name?.[0]?.toUpperCase() || "U"}
            </div>
            <div>
              <h1 className="font-heading font-bold text-xl text-text-primary">{user?.name}</h1>
              <p className="text-text-muted text-sm">{user?.email}</p>
              <span className="inline-flex items-center gap-1 mt-1 text-xs font-medium px-2 py-0.5 rounded-full bg-brand-orange-light text-brand-orange capitalize">
                {user?.role || "customer"}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: "📋", label: "My Bookings", desc: "View and manage your bookings" },
            { icon: "⭐", label: "Reviews", desc: "Your ratings and feedback" },
            { icon: "⚙️", label: "Settings", desc: "Profile and preferences" },
          ].map((card) => (
            <div key={card.label} className="auth-card cursor-pointer hover:shadow-card-hover transition-shadow">
              <div className="text-3xl mb-3">{card.icon}</div>
              <h3 className="font-heading font-semibold text-text-primary">{card.label}</h3>
              <p className="text-text-muted text-sm mt-1">{card.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 rounded-xl bg-brand-navy-light border border-brand-navy/10 text-sm text-brand-navy">
          🎉 <strong>Welcome to FixIt!</strong> Your home services are just a click away. Book your first service today.
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
