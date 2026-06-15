import ToastMessage from "../../../components/Toast Message/ToastMessage";
import { useModal } from "../../../Hooks/UseModal";
import { useRefresh } from "../../../Hooks/UseRefresh";
import { useToastMessage } from "../../../Hooks/UseToastMessage";
import AddUserFormModal from "./AddUserFormModal";
import EditUserFormModal from "./EditUserFormModal";
import DeleteUserFormModal from "./DeleteUserFormModal";
import UserList from "./UserList";

import type { UserColumns } from "../../../Interface/UserInterface";

const UserMainPage = () => {
  const {
    isOpen: isAddOpen,
    openModal: openAdd,
    closeModal: closeAdd,
  } = useModal(false);

  const {
    isOpen: isEditOpen,
    selectedItem: selectedUserForEdit,
    openModal: openEdit,
    closeModal: closeEdit,
  } = useModal<UserColumns>(false);

  const {
    isOpen: isDeleteOpen,
    selectedItem: selectedUserForDelete,
    openModal: openDelete,
    closeModal: closeDelete,
  } = useModal<UserColumns>(false);

  const {
    message: toastMessage,
    isFailed,
    isVisible: toastVisible,
    showToastMessage,
    closeToastMessage,
  } = useToastMessage("", false, false);

  const { refresh, handleRefresh } = useRefresh(false);

  return (
    <>
      <ToastMessage
        message={toastMessage}
        isFailed={isFailed}
        isVisible={toastVisible}
        onClose={closeToastMessage}
      />
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-coffee-dark">User Management</h1>
      </div>
      <AddUserFormModal
        onUserAdded={showToastMessage}
        refreshKey={handleRefresh}
        isOpen={isAddOpen}
        onClose={closeAdd}
      />
      <EditUserFormModal
        user={selectedUserForEdit}
        onUserUpdated={showToastMessage}
        refreshKey={handleRefresh}
        isOpen={isEditOpen}
        onClose={closeEdit}
      />
      <DeleteUserFormModal
        user={selectedUserForDelete}
        onUserDeleted={showToastMessage}
        refreshKey={handleRefresh}
        isOpen={isDeleteOpen}
        onClose={closeDelete}
      />
      <UserList
        onAddUser={openAdd}
        onEditUser={(user) => openEdit(user)}
        onDeleteUser={(user) => openDelete(user)}
        refreshKey={refresh}
      />
    </>
  );
};

export default UserMainPage;
