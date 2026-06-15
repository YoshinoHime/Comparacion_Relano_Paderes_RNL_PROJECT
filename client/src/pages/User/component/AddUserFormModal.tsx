import { useEffect, useState, type FC, type FormEvent } from "react";
import FloatingLabelInput from "../../../components/input/FloatingLabelInput";
import Modal from "../../../components/Modal/index";
import FloatingLabelSelect from "../../../components/Select/FloatingLabelSelect";
import SubmitButton from "../../../components/Button/SubmitButton";
import CloseButton from "../../../components/Button/CloseButton";
import PositionService from "../../../service/PositionService";
import UserService from "../../../service/UserService";
import type { UserFieldErrors } from "../../../Interface/UserInterface";

interface AddUserFormModalProps {
  onUserAdded: (message: string) => void;
  refreshKey: () => void;
  isOpen: boolean;
  onClose: () => void;
}

const AddUserFormModal: FC<AddUserFormModalProps> = ({
  onUserAdded,
  refreshKey,
  isOpen,
  onClose,
}) => {
  const [loadingStore, setLoadingStore] = useState(false);
  const [positions, setPositions] = useState<{ position_id: number; position_name: string }[]>([]);
  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [suffixName, setSuffixName] = useState("");
  const [positionId, setPositionId] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [errors, setErrors] = useState<UserFieldErrors>({});

  useEffect(() => {
    if (isOpen) {
      PositionService.loadAllPositions()
        .then((res) => setPositions(res.data.positions))
        .catch(() => setPositions([]));
    }
  }, [isOpen]);

  const resetForm = () => {
    setFirstName("");
    setMiddleName("");
    setLastName("");
    setSuffixName("");
    setPositionId("");
    setBirthDate("");
    setUsername("");
    setPassword("");
    setPasswordConfirmation("");
    setErrors({});
  };

  const handleStoreUser = async (e: FormEvent) => {
    e.preventDefault();
    setLoadingStore(true);
    setErrors({});
    try {
      const res = await UserService.storeUser({
        first_name: firstName,
        middle_name: middleName,
        last_name: lastName,
        suffix_name: suffixName,
        position_id: positionId || null,
        birth_date: birthDate,
        username,
        password,
        password_confirmation: passwordConfirmation,
      });
      if (res.status === 200) {
        onUserAdded(res.data.message);
        refreshKey();
        resetForm();
        onClose();
      }
    } catch (error: unknown) {
      const err = error as { response?: { status?: number; data?: { errors?: UserFieldErrors } } };
      if (err.response?.status === 422) {
        setErrors(err.response.data?.errors ?? {});
      }
    } finally {
      setLoadingStore(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} showCloseButton>
      <form onSubmit={handleStoreUser} className="flex flex-col">
        <h1 className="text-2xl border-b border-coffee-cream p-4 font-semibold text-coffee-dark">
          Add User
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6">
          <FloatingLabelInput label="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)} errors={errors.first_name} required />
          <FloatingLabelInput label="Middle Name" value={middleName} onChange={(e) => setMiddleName(e.target.value)} errors={errors.middle_name} />
          <FloatingLabelInput label="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)} errors={errors.last_name} required />
          <FloatingLabelInput label="Suffix Name" value={suffixName} onChange={(e) => setSuffixName(e.target.value)} errors={errors.suffix_name} />
          <FloatingLabelSelect label="Position" value={positionId} onChange={(e) => setPositionId(e.target.value)} errors={errors.position_id}>
            <option value="">Select Position</option>
            {positions.map((p) => (
              <option key={p.position_id} value={p.position_id}>{p.position_name}</option>
            ))}
          </FloatingLabelSelect>
          <FloatingLabelInput label="Birth Date" type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} errors={errors.birth_date} required />
          <FloatingLabelInput label="Username" value={username} onChange={(e) => setUsername(e.target.value)} errors={errors.username} required />
          <FloatingLabelInput label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} errors={errors.password} required />
          <FloatingLabelInput label="Confirm Password" type="password" value={passwordConfirmation} onChange={(e) => setPasswordConfirmation(e.target.value)} errors={errors.password_confirmation} required />
        </div>
        <div className="flex justify-end gap-2 p-4 border-t border-coffee-cream">
          <CloseButton label="Close" onClose={onClose} />
          <SubmitButton loading={loadingStore} title="Save User" loadingLabel="Saving..." />
        </div>
      </form>
    </Modal>
  );
};

export default AddUserFormModal;
