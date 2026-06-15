import {
  useState,
  useEffect,
  createContext,
  useContext,
  type FC,
  type ReactNode,
} from "react";
import type { UserDetails } from "../Interface/AuthInterface";
import AuthService from "../service/AuthService";

interface AuthContextType {
  user: UserDetails | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  setUser: (user: UserDetails | null) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserDetails | null>(null);
  const [loading, setLoading] = useState(true);

  const login = async (username: string, password: string) => {
    const res = await AuthService.login({ username, password });
    if (res.status === 200) {
      localStorage.setItem("token", res.data.token);
      setUser(res.data.user);
    }
  };

  const logout = async () => {
    try {
      await AuthService.logout();
    } finally {
      localStorage.removeItem("token");
      setUser(null);
    }
  };

  const checkAuth = async () => {
    setLoading(true);
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const res = await AuthService.me();
        if (res.status === 200) {
          setUser(res.data);
        } else {
          localStorage.removeItem("token");
          setUser(null);
        }
      } catch {
        localStorage.removeItem("token");
        setUser(null);
      }
    } else {
      setUser(null);
    }
    setLoading(false);
  };

  useEffect(() => {
    checkAuth();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
