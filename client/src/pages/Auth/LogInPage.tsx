import ToastMessage from "../../components/Toast Message/ToastMessage";
import { useToastMessage } from "../../Hooks/UseToastMessage";
import AuthPageLayout from "./AuthPageLayout";
import LoginForm from "./LogInForm";

const LoginPage = () => {
  const { message, isFailed, isVisible, showToastMessage, closeToastMessage } =
    useToastMessage("", false, false);

  return (
    <AuthPageLayout>
      <ToastMessage
        message={message}
        isFailed={isFailed}
        isVisible={isVisible}
        onClose={closeToastMessage}
      />
      <LoginForm message={showToastMessage} />
    </AuthPageLayout>
  );
};

export default LoginPage;
