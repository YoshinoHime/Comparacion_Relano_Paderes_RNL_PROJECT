import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import AddPositionForm from "./AddPositionForm";
import PositionList from "./PositionList";
import ToastMessage from "../../components/Toast Message/ToastMessage";
import { useToastMessage } from "../../Hooks/UseToastMessage";
import { useRefresh } from "../../Hooks/UseRefresh";

const PositionMainPage = () => {
  const location = useLocation();
  const {
    message: toastMessage,
    isFailed,
    isVisible: toastMessageIsVisible,
    showToastMessage,
    closeToastMessage,
  } = useToastMessage("", false, false);
  const { refresh, handleRefresh } = useRefresh(false);

  useEffect(() => {
    document.title = "Positions | Cornelia Cafe";
  }, []);

  useEffect(() => {
    if (location.state?.message) {
      showToastMessage(location.state.message, location.state.isFailed ?? false);
      handleRefresh();
      window.history.replaceState({}, document.title);
    }
  }, [location.state, showToastMessage, handleRefresh]);

  return (
    <>
      <ToastMessage
        message={toastMessage}
        isFailed={isFailed}
        isVisible={toastMessageIsVisible}
        onClose={closeToastMessage}
      />
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-coffee-dark">Position Management</h1>
        <p className="text-coffee-muted text-sm mt-1">
          Manage employee positions at Cornelia Cafe
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-lg font-semibold text-coffee-dark mb-4 flex items-center gap-2">
            <span>☕</span> Add New Position
          </h2>
          <AddPositionForm
            onPositionAdded={(msg, failed) => showToastMessage(msg, failed)}
            refreshKey={handleRefresh}
          />
        </div>
        <div className="card">
          <PositionList refreshKey={refresh} />
        </div>
      </div>
    </>
  );
};

export default PositionMainPage;
