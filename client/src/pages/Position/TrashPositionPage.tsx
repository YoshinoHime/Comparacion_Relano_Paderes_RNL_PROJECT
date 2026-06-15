import { useCallback, useEffect, useState, type FC } from "react";
import PositionService from "../../service/PositionService";
import type { PositionColumns } from "../../Interface/PositionInterface";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableCell,
} from "../../components/Table/index";
import Spinner from "../../components/Spinner/Spinner";
import ToastMessage from "../../components/Toast Message/ToastMessage";
import { useToastMessage } from "../../Hooks/UseToastMessage";

const TrashPositionPage: FC = () => {
  const [positions, setPositions] = useState<PositionColumns[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [perPage, setPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [restoring, setRestoring] = useState<number | null>(null);

  const {
    message: toastMessage,
    isFailed,
    isVisible,
    showToastMessage,
    closeToastMessage,
  } = useToastMessage("", false, false);

  const fetchTrashed = useCallback(async () => {
    setLoading(true);
    try {
      const res = await PositionService.loadTrashedPositions({
        search,
        per_page: perPage,
        page: currentPage,
      });
      setPositions(res.data.data);
      setTotalPages(res.data.last_page);
      setTotal(res.data.total);
    } catch {
      setPositions([]);
    } finally {
      setLoading(false);
    }
  }, [search, perPage, currentPage]);

  useEffect(() => {
    document.title = "Trash | Cornelia Cafe";
    fetchTrashed();
  }, [fetchTrashed]);

  const handleRestore = async (positionId: number) => {
    setRestoring(positionId);
    try {
      const res = await PositionService.restorePosition(positionId);
      showToastMessage(res.data.message);
      fetchTrashed();
    } catch {
      showToastMessage("Failed To Restore Position", true);
    } finally {
      setRestoring(null);
    }
  };

  return (
    <>
      <ToastMessage
        message={toastMessage}
        isFailed={isFailed}
        isVisible={isVisible}
        onClose={closeToastMessage}
      />
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-coffee-dark">Trash</h1>
        <p className="text-coffee-muted text-sm mt-1">
          Deleted positions ({total}) — restore or permanently manage records
        </p>
      </div>
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <input
            type="text"
            placeholder="Search deleted positions..."
            className="input-field flex-1"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
          />
          <select
            className="input-field sm:w-28"
            value={perPage}
            onChange={(e) => { setPerPage(Number(e.target.value)); setCurrentPage(1); }}
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
        </div>

        {loading ? (
          <div className="flex justify-center py-8"><Spinner /></div>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-coffee-cream">
            <Table className="w-full text-sm">
              <TableHeader>
                <TableRow className="table-header">
                  <TableCell isHeader className="px-4 py-3 text-left">Name</TableCell>
                  <TableCell isHeader className="px-4 py-3 text-left">Status</TableCell>
                  <TableCell isHeader className="px-4 py-3 text-left">Deleted At</TableCell>
                  <TableCell isHeader className="px-4 py-3 text-center">Actions</TableCell>
                </TableRow>
              </TableHeader>
              <TableBody>
                {positions.length === 0 ? (
                  <TableRow>
                    <TableCell className="px-4 py-6 text-center text-coffee-muted">
                      No deleted positions.
                    </TableCell>
                  </TableRow>
                ) : (
                  positions.map((pos) => (
                    <TableRow key={pos.position_id} className="border-b border-coffee-cream">
                      <TableCell className="px-4 py-3">{pos.position_name}</TableCell>
                      <TableCell className="px-4 py-3">
                        <span className={pos.status === "Active" ? "status-active" : "status-inactive"}>
                          {pos.status}
                        </span>
                      </TableCell>
                      <TableCell className="px-4 py-3 text-coffee-muted">
                        {pos.deleted_at ? new Date(pos.deleted_at).toLocaleDateString() : "—"}
                      </TableCell>
                      <TableCell className="px-4 py-3 text-center">
                        <button
                          onClick={() => handleRestore(pos.position_id)}
                          disabled={restoring === pos.position_id}
                          className="btn-success text-sm py-1 px-3 disabled:opacity-60"
                        >
                          {restoring === pos.position_id ? "Restoring..." : "Restore"}
                        </button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex justify-between items-center mt-4 text-sm">
            <span className="text-coffee-muted">Page {currentPage} of {totalPages}</span>
            <div className="flex gap-2">
              <button
                disabled={currentPage <= 1}
                onClick={() => setCurrentPage((p) => p - 1)}
                className="px-3 py-1 rounded border border-coffee-latte disabled:opacity-40"
              >
                Previous
              </button>
              <button
                disabled={currentPage >= totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
                className="px-3 py-1 rounded border border-coffee-latte disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default TrashPositionPage;
