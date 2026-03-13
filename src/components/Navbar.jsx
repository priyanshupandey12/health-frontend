import { Link, useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, History, FileText, User, Leaf, LogOut } from "lucide-react";
import useAuthStore from "../store/authStore";

const NAV_ITEMS = [
  { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { path: "/history",   label: "History",   icon: History         },
  { path: "/report",    label: "Report",    icon: FileText        },
  { path: "/profile",   label: "Profile",   icon: User            },
];

export default function Navbar() {
  const location = useLocation();
  const navigate  = useNavigate();
  const { user, logout } = useAuthStore();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <>
 
      <aside className="hidden lg:flex flex-col w-60 min-h-screen bg-white border-r border-gray-100 px-4 py-6 fixed left-0 top-0 z-40">


        <Link to="/dashboard" className="flex items-center gap-3 px-2 mb-10">
          <div className="w-9 h-9 bg-[#4ade80] rounded-xl flex items-center justify-center flex-shrink-0">
            <Leaf className="w-5 h-5 text-[#1a4a2e]" strokeWidth={2.5} />
          </div>
          <span className="font-black text-xl text-[#1a4a2e] tracking-tight">Aahar</span>
        </Link>


        <nav className="flex-1 space-y-1">
          {NAV_ITEMS.map(({ path, label, icon: Icon }) => {
            const isActive = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? "bg-[#f0fdf4] text-[#1a4a2e]"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? "text-[#4ade80]" : ""}`} strokeWidth={2} />
                {label}
             
                {isActive && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#4ade80]" />
                )}
              </Link>
            );
          })}
        </nav>

     
        <div className="border-t border-gray-100 pt-4 mt-4">
          <div className="flex items-center gap-3 px-2 mb-3">
            <div className="w-8 h-8 rounded-full bg-[#4ade80]/20 flex items-center justify-center text-sm font-bold text-[#1a4a2e] flex-shrink-0">
              {user?.name?.charAt(0).toUpperCase()}
    
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-800 truncate">{user?.name}</p>
              <p className="text-xs text-gray-400 truncate">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold text-gray-500 hover:bg-red-50 hover:text-red-500 transition-all"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>


      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-100 px-2 py-2 flex items-center justify-around">
        {NAV_ITEMS.map(({ path, label, icon: Icon }) => {
          const isActive = location.pathname === path;
          return (
            <Link
              key={path}
              to={path}
              className={`flex flex-col items-center gap-1 px-4 py-1.5 rounded-xl transition-all ${
                isActive ? "text-[#1a4a2e]" : "text-gray-400"
              }`}
            >
              <div className={`p-1.5 rounded-lg ${isActive ? "bg-[#4ade80]/20" : ""}`}>
                <Icon className="w-5 h-5" strokeWidth={2} />
              </div>
              <span className="text-[10px] font-semibold">{label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}