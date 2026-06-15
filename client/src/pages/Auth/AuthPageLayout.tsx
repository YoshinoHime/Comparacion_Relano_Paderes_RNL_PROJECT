import type { FC, ReactNode } from "react";

interface AuthPageLayoutProps {
  children: ReactNode;
}

const AuthPageLayout: FC<AuthPageLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-row bg-coffee-bg">
      <div className="flex flex-col justify-center items-center w-full lg:w-1/2">
        <div className="w-full max-w-md p-8 bg-white rounded-xl shadow-lg border border-coffee-latte/20 mx-4">
          <div className="flex flex-col items-center mb-6">
            <span className="text-5xl mb-3">☕</span>
            <h2 className="text-2xl font-bold text-coffee-dark">Cornelia Cafe</h2>
            <p className="text-coffee-muted text-sm mt-1">Position Management System</p>
            <p className="text-coffee-muted text-sm mt-4">Sign in to your account</p>
          </div>
          {children}
        </div>
      </div>
      <div className="hidden lg:flex w-1/2 h-screen items-center justify-center bg-coffee-dark">
        <div className="text-center text-white px-12">
          <span className="text-8xl block mb-6">☕</span>
          <h1 className="text-3xl font-bold mb-3">Welcome Back</h1>
          <p className="text-coffee-cream/80 text-lg">
            Manage employee positions with ease. Track active roles, monitor status, and keep your cafe running smoothly.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthPageLayout;
