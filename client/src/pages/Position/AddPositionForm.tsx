import { useState, type FC, type FormEvent } from "react";
import SubmitButton from "../../components/Button/SubmitButton";
import FloatingLabelInput from "../../components/input/FloatingLabelInput";
import PositionService from "../../service/PositionService";
import type { PositionFieldErrors } from "../../Interface/PositionInterface";

interface AddPositionFormProps {
  onPositionAdded: (message: string, isFailed?: boolean) => void;
  refreshKey: () => void;
}

const AddPositionForm: FC<AddPositionFormProps> = ({
  onPositionAdded,
  refreshKey,
}) => {
  const [loading, setLoading] = useState(false);
  const [positionName, setPositionName] = useState("");
  const [positionDescription, setPositionDescription] = useState("");
  const [status, setStatus] = useState<"Active" | "Inactive">("Active");
  const [errors, setErrors] = useState<PositionFieldErrors>({});

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);

    try {
      const res = await PositionService.storePosition({
        position_name: positionName,
        position_description: positionDescription,
        status,
      });

      if (res.status === 200 || res.status === 201) {
        setPositionName("");
        setPositionDescription("");
        setStatus("Active");
        onPositionAdded(res.data.message);
        refreshKey();
      }
    } catch (error: unknown) {
      const err = error as { response?: { status?: number; data?: { errors?: PositionFieldErrors; message?: string } } };
      if (err.response?.status === 422) {
        setErrors(err.response.data?.errors ?? {});
      } else {
        onPositionAdded("Failed To Create Position", true);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <FloatingLabelInput
        label="Position Name"
        name="position_name"
        value={positionName}
        onChange={(e) => setPositionName(e.target.value)}
        error={errors.position_name?.[0]}
        required
      />
      <div>
        <label className="block text-sm font-medium text-coffee-text mb-1">
          Description
        </label>
        <textarea
          className="input-field min-h-[80px]"
          value={positionDescription}
          onChange={(e) => setPositionDescription(e.target.value)}
          placeholder="Position description..."
        />
        {errors.position_description?.[0] && (
          <p className="text-coffee-danger text-xs mt-1">{errors.position_description[0]}</p>
        )}
      </div>
      <div>
        <label className="block text-sm font-medium text-coffee-text mb-1">
          Status <span className="text-coffee-danger">*</span>
        </label>
        <select
          className="input-field"
          value={status}
          onChange={(e) => setStatus(e.target.value as "Active" | "Inactive")}
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>
      <div className="flex justify-end">
        <SubmitButton loading={loading} title="Add Position" loadingLabel="Adding..." />
      </div>
    </form>
  );
};

export default AddPositionForm;
