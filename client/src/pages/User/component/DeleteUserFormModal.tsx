import { useState, type FC } from "react";
import Modal from "../../../components/Modal/index";
import CloseButton from "../../../components/Button/CloseButton";
import UserService from "../../../service/UserService";
import type { UserColumns } from "../../../Interface/UserInterface";

interface DeleteUserFormModalProps {
  user: UserColumns | null;
  onUserDeleted: (message: string) => void;
  refreshKey: () => void;
  isOpen: boolean;
  onClose: () => void;
}

const DeleteUserFormModal: FC<DeleteUserFormModalProps> = ({
  user,
  onUserDeleted,
  refreshKey,
  isOpen,
  onClose,
}) => {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const res = await UserService.destroyUser(user.user_id);
      onUserDeleted(res.data.message);
      refreshKey();
      onClose();
    } catch {
      onUserDeleted("Failed to delete user.");
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} showCloseButton>
      <div className="p-6 text-center">
        <span className="text-4xl">⚠️</span>
        <h2 className="text-xl font-bold text-coffee-dark mt-4">Delete User</h2>
        <p className="text-coffee-muted mt-2">
          Are you sure you want to delete{" "}
          <strong>{user.first_name} {user.last_name}</strong>?
        </p>
        <div className="flex justify-center gap-3 mt-6">
          <CloseButton label="Cancel" onClose={onClose} />
          <button
            type="button"
            onClick={handleDelete}
            disabled={loading}
            className="btn-danger disabled:opacity-60"
          >
            {loading ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteUserFormModal;
