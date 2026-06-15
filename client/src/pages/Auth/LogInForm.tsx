import { useState, type FC, type FormEvent } from "react";
import SubmitButton from "../../components/Button/SubmitButton";
import FloatingLabelInput from "../../components/input/FloatingLabelInput";
import type { LoginCredentialsErrorFields } from "../../Interface/AuthInterface";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

interface LoginFormProps {
  message: (message: string, isFailed?: boolean) => void;
}

const LoginForm: FC<LoginFormProps> = ({ message }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<LoginCredentialsErrorFields>({});

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors({});

    try {
      await login(username, password);
      navigate("/dashboard");
    } catch (error: unknown) {
      const err = error as { response?: { status?: number; data?: { message?: string; errors?: LoginCredentialsErrorFields } } };
      if (err.response?.status === 401) {
        message(err.response.data?.message ?? "Invalid credentials.", true);
      } else if (err.response?.status === 422) {
        setErrors(err.response.data?.errors ?? {});
      } else {
        message("An unexpected error occurred.", true);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <div className="mb-4">
        <FloatingLabelInput
          label="Username"
          type="text"
          name="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          errors={errors.username}
          required
          autoFocus
        />
      </div>
      <div className="mb-4">
        <FloatingLabelInput
          label="Password"
          type="password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          errors={errors.password}
          required
        />
      </div>
      <SubmitButton
        className="w-full"
        title="Sign In"
        loading={isLoading}
        loadingLabel="Signing In..."
      />
    </form>
  );
};

export default LoginForm;
