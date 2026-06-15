import { useEffect, useState, type FC, type FormEvent } from "react";
import FloatingLabelInput from "../../../components/input/FloatingLabelInput";
import Modal from "../../../components/Modal/index";
import FloatingLabelSelect from "../../../components/Select/FloatingLabelSelect";
import SubmitButton from "../../../components/Button/SubmitButton";
import CloseButton from "../../../components/Button/CloseButton";
import PositionService from "../../../service/PositionService";
import UserService from "../../../service/UserService";
import type { UserColumns, UserFieldErrors } from "../../../Interface/UserInterface";

interface EditUserFormModalProps {
  user: UserColumns | null;
  onUserUpdated: (message: string) => void;
  refreshKey: () => void;
  isOpen: boolean;
  onClose: () => void;
}

const EditUserFormModal: FC<EditUserFormModalProps> = ({
  user,
  onUserUpdated,
  refreshKey,
  isOpen,
  onClose,
}) => {
  const [loading, setLoading] = useState(false);
  const [positions, setPositions] = useState<{ position_id: number; position_name: string }[]>([]);
  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [suffixName, setSuffixName] = useState("");
  const [positionId, setPositionId] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [username, setUsername] = useState("");
  const [errors, setErrors] = useState<UserFieldErrors>({});

  useEffect(() => {
    if (isOpen && user) {
      setFirstName(user.first_name);
      setMiddleName(user.middle_name ?? "");
      setLastName(user.last_name);
      setSuffixName(user.suffix_name ?? "");
      setPositionId(user.position?.position_id?.toString() ?? "");
      setBirthDate(user.birth_date?.split("T")[0] ?? user.birth_date);
      setUsername(user.username);
      PositionService.loadAllPositions()
        .then((res) => setPositions(res.data.positions))
        .catch(() => setPositions([]));
    }
  }, [isOpen, user]);

  const handleUpdate = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setLoading(true);
    setErrors({});
    try {
      const res = await UserService.updateUser(user.user_id, {
        first_name: firstName,
        middle_name: middleName,
        last_name: lastName,
        suffix_name: suffixName,
        position_id: positionId || null,
        birth_date: birthDate,
        username,
      });
      onUserUpdated(res.data.message);
      refreshKey();
      onClose();
    } catch (error: unknown) {
      const err = error as { response?: { status?: number; data?: { errors?: UserFieldErrors } } };
      if (err.response?.status === 422) {
        setErrors(err.response.data?.errors ?? {});
      }
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} showCloseButton>
      <form onSubmit={handleUpdate}>
        <h1 className="text-2xl border-b border-coffee-cream p-4 font-semibold text-coffee-dark">
          Edit User
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6">
          <FloatingLabelInput label="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)} errors={errors.first_name} required />
          <FloatingLabelInput label="Middle Name" value={middleName} onChange={(e) => setMiddleName(e.target.value)} errors={errors.middle_name} />
          <FloatingLabelInput label="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)} errors={errors.last_name} required />
          <FloatingLabelInput label="Suffix Name" value={suffixName} onChange={(e) => setSuffixName(e.target.value)} errors={errors.suffix_name} />
          <FloatingLabelSelect label="Position" name="position_id" value={positionId} onChange={(e) => setPositionId(e.target.value)} errors={errors.position_id}>
            <option value="">Select Position</option>
            {positions.map((p) => (
              <option key={p.position_id} value={p.position_id}>{p.position_name}</option>
            ))}
          </FloatingLabelSelect>
          <FloatingLabelInput label="Birth Date" type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} errors={errors.birth_date} required />
          <FloatingLabelInput label="Username" value={username} onChange={(e) => setUsername(e.target.value)} errors={errors.username} required />
        </div>
        <div className="flex justify-end gap-2 p-4 border-t border-coffee-cream">
          <CloseButton label="Close" onClose={onClose} />
          <SubmitButton loading={loading} title="Update User" loadingLabel="Updating..." />
        </div>
      </form>
    </Modal>
  );
};

export default EditUserFormModal;
