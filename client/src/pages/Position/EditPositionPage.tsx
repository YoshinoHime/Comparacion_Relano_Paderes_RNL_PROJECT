import { useEffect, useState, type FC, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import BackButton from "../../components/Button/BackButton";
import SubmitButton from "../../components/Button/SubmitButton";
import FloatingLabelInput from "../../components/input/FloatingLabelInput";
import PositionService from "../../service/PositionService";
import type { PositionFieldErrors } from "../../Interface/PositionInterface";
import Spinner from "../../components/Spinner/Spinner";

const EditPositionPage: FC = () => {
  const { position_id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [positionName, setPositionName] = useState("");
  const [positionDescription, setPositionDescription] = useState("");
  const [status, setStatus] = useState<"Active" | "Inactive">("Active");
  const [errors, setErrors] = useState<PositionFieldErrors>({});

  useEffect(() => {
    document.title = "Edit Position | Cornelia Cafe";
    const fetchPosition = async () => {
      try {
        const res = await PositionService.getPosition(position_id!);
        const pos = res.data.position;
        setPositionName(pos.position_name);
        setPositionDescription(pos.position_description || "");
        setStatus(pos.status);
      } catch {
        navigate("/positions", { state: { message: "Position not found.", isFailed: true } });
      } finally {
        setLoading(false);
      }
    };
    fetchPosition();
  }, [position_id, navigate]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrors({});
    setSaving(true);
    try {
      const res = await PositionService.updatePosition(position_id!, {
        position_name: positionName,
        position_description: positionDescription,
        status,
      });
      navigate("/positions", { state: { message: res.data.message } });
    } catch (error: unknown) {
      const err = error as { response?: { status?: number; data?: { errors?: PositionFieldErrors } } };
      if (err.response?.status === 422) {
        setErrors(err.response.data?.errors ?? {});
      } else {
        navigate("/positions", { state: { message: "Failed To Update Position", isFailed: true } });
      }
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto card">
      <div className="flex items-center gap-3 mb-6">
        <BackButton />
        <h1 className="text-xl font-bold text-coffee-dark">Edit Position</h1>
      </div>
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
          <label className="block text-sm font-medium text-coffee-text mb-1">Description</label>
          <textarea
            className="input-field min-h-[80px]"
            value={positionDescription}
            onChange={(e) => setPositionDescription(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-coffee-text mb-1">Status</label>
          <select
            className="input-field"
            value={status}
            onChange={(e) => setStatus(e.target.value as "Active" | "Inactive")}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
        <div className="flex justify-end gap-3">
          <SubmitButton loading={saving} title="Update Position" loadingLabel="Updating..." />
        </div>
      </form>
    </div>
  );
};

export default EditPositionPage;
