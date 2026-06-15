import { useCallback, useEffect, useState, type FC } from "react";
import { Link } from "react-router-dom";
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

interface PositionListProps {
  refreshKey: boolean;
}

const PositionList: FC<PositionListProps> = ({ refreshKey }) => {
  const [positions, setPositions] = useState<PositionColumns[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [sortBy, setSortBy] = useState("created_at");
  const [sortDir, setSortDir] = useState("desc");
  const [perPage, setPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const fetchPositions = useCallback(async () => {
    setLoading(true);
    try {
      const res = await PositionService.loadPositions({
        search,
        status: statusFilter,
        sort_by: sortBy,
        sort_dir: sortDir,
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
  }, [search, statusFilter, sortBy, sortDir, perPage, currentPage]);

  useEffect(() => {
    fetchPositions();
  }, [fetchPositions, refreshKey]);

  const handleSort = (field: string) => {
    if (sortBy === field) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortDir("asc");
    }
  };

  return (
    <div>
      <h2 className="text-lg font-semibold text-coffee-dark mb-4 flex items-center gap-2">
        <span>📋</span> Positions ({total})
      </h2>

      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <input
          type="text"
          placeholder="Search by name or description..."
          className="input-field flex-1"
          value={search}
          onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
        />
        <select
          className="input-field sm:w-40"
          value={statusFilter}
          onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
        >
          <option value="">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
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
                <TableCell isHeader className="px-4 py-3 text-left cursor-pointer" onClick={() => handleSort("position_name")}>
                  Name {sortBy === "position_name" && (sortDir === "asc" ? "↑" : "↓")}
                </TableCell>
                <TableCell isHeader className="px-4 py-3 text-left">Description</TableCell>
                <TableCell isHeader className="px-4 py-3 text-left cursor-pointer" onClick={() => handleSort("status")}>
                  Status {sortBy === "status" && (sortDir === "asc" ? "↑" : "↓")}
                </TableCell>
                <TableCell isHeader className="px-4 py-3 text-center">Actions</TableCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              {positions.length === 0 ? (
                <TableRow>
                  <TableCell className="px-4 py-6 text-center text-coffee-muted" >
                    <span className="col-span-4">No positions found.</span>
                  </TableCell>
                </TableRow>
              ) : (
                positions.map((pos) => (
                  <TableRow key={pos.position_id} className="border-b border-coffee-cream hover:bg-coffee-cream/30">
                    <TableCell className="px-4 py-3 font-medium">{pos.position_name}</TableCell>
                    <TableCell className="px-4 py-3 text-coffee-muted max-w-xs truncate">
                      {pos.position_description || "—"}
                    </TableCell>
                    <TableCell className="px-4 py-3">
                      <span className={pos.status === "Active" ? "status-active" : "status-inactive"}>
                        {pos.status}
                      </span>
                    </TableCell>
                    <TableCell className="px-4 py-3 text-center">
                      <Link
                        to={`/position/edit/${pos.position_id}`}
                        className="text-coffee-primary hover:underline mr-3"
                      >
                        Edit
                      </Link>
                      <Link
                        to={`/position/delete/${pos.position_id}`}
                        className="text-coffee-danger hover:underline"
                      >
                        Delete
                      </Link>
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
  );
};

export default PositionList;
