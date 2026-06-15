import { useEffect, useState, type FC } from "react";
import { useNavigate, useParams } from "react-router-dom";
import BackButton from "../../components/Button/BackButton";
import PositionService from "../../service/PositionService";
import Spinner from "../../components/Spinner/Spinner";

const DeletePositionPage: FC = () => {
  const { position_id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [positionName, setPositionName] = useState("");

  useEffect(() => {
    document.title = "Delete Position | Cornelia Cafe";
    const fetchPosition = async () => {
      try {
        const res = await PositionService.getPosition(position_id!);
        setPositionName(res.data.position.position_name);
      } catch {
        navigate("/positions", { state: { message: "Position not found.", isFailed: true } });
      } finally {
        setLoading(false);
      }
    };
    fetchPosition();
  }, [position_id, navigate]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      const res = await PositionService.destroyPosition(position_id!);
      navigate("/positions", { state: { message: res.data.message } });
    } catch {
      navigate("/positions", { state: { message: "Failed To Delete Position", isFailed: true } });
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
    <div className="max-w-md mx-auto card text-center">
      <BackButton />
      <div className="mt-4">
        <span className="text-4xl">🗑️</span>
        <h1 className="text-xl font-bold text-coffee-dark mt-4">Delete Position</h1>
        <p className="text-coffee-muted mt-2">
          Are you sure you want to delete <strong>{positionName}</strong>?
          This will move it to trash.
        </p>
        <div className="flex justify-center gap-3 mt-6">
          <button
            onClick={() => navigate("/positions")}
            className="px-4 py-2 rounded-lg border border-coffee-latte text-coffee-text hover:bg-coffee-cream"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="btn-danger disabled:opacity-60"
          >
            {deleting ? "Deleting..." : "Delete Position"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeletePositionPage;
