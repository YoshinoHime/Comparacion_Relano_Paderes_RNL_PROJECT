import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useHeader } from "../context/HeaderContext";
import { useSidebar } from "../context/SidebarContext";
import { useAuth } from "../context/AuthContext";

const AppHeader = () => {
  const { isOpen, toggleUserMenu } = useHeader();
  const { toggleSidebar } = useSidebar();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogout = async (e: FormEvent) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      await logout();
      navigate("/");
    } finally {
      setIsLoading(false);
    }
  };

  const handleUserFullNameFormat = () => {
    if (!user) return "Guest User";
    let fullName = `${user.last_name}, ${user.first_name}`;
    if (user.middle_name) fullName += ` ${user.middle_name.charAt(0)}.`;
    if (user.suffix_name) fullName += ` ${user.suffix_name}`;
    return fullName;
  };

  const profilePic = user?.profile_picture
    ? `${import.meta.env.VITE_API_URL?.replace("/api", "")}/storage/${user.profile_picture}`
    : null;

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 z-40" onClick={toggleUserMenu} />
      )}
      <nav className="fixed top-0 z-50 w-full bg-white border-b border-coffee-latte/20 shadow-sm">
        <div className="px-3 py-3 lg:px-5 lg:pl-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center justify-start">
              <button
                type="button"
                onClick={toggleSidebar}
                className="inline-flex items-center p-2 text-coffee-primary rounded-lg sm:hidden hover:bg-coffee-cream"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zm0 10.5a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5a.75.75 0 01-.75-.75zM2 10a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 10z" />
                </svg>
              </button>
              <Link to="/dashboard" className="flex ms-2 md:me-24 items-center gap-2">
                <span className="text-2xl">☕</span>
                <span className="self-center text-xl font-semibold sm:text-2xl whitespace-nowrap text-coffee-dark">
                  Cornelia Cafe
                </span>
              </Link>
            </div>
            <div className="flex items-center">
              <div className="flex items-center ms-3 relative">
                <button
                  type="button"
                  onClick={toggleUserMenu}
                  className="flex text-sm bg-coffee-primary rounded-full focus:ring-4 focus:ring-coffee-latte/40"
                >
                  {profilePic ? (
                    <img className="w-8 h-8 rounded-full object-cover" src={profilePic} alt="user" />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-coffee-dark flex items-center justify-center text-white text-sm font-bold">
                      {user?.first_name?.charAt(0) ?? "U"}
                    </div>
                  )}
                </button>
                <div
                  className={`absolute right-0 top-10 min-w-[200px] z-50 ${
                    isOpen ? "block" : "hidden"
                  } my-4 text-base list-none bg-white divide-y divide-coffee-cream rounded-lg shadow-lg border border-coffee-latte/20`}
                >
                  <div className="px-4 py-3">
                    <p className="text-sm text-coffee-text font-medium">
                      {handleUserFullNameFormat()}
                    </p>
                    <p className="text-sm text-coffee-muted truncate">
                      {user?.username}
                    </p>
                  </div>
                  <ul className="py-1">
                    <li>
                      <Link
                        to="/profile"
                        className="block px-4 py-2 text-sm text-coffee-text hover:bg-coffee-cream"
                        onClick={toggleUserMenu}
                      >
                        Profile
                      </Link>
                    </li>
                    <li>
                      <button
                        onClick={handleLogout}
                        disabled={isLoading}
                        className="w-full text-left block px-4 py-2 text-sm text-coffee-danger hover:bg-coffee-cream"
                      >
                        {isLoading ? "Signing out..." : "Sign out"}
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default AppHeader;
