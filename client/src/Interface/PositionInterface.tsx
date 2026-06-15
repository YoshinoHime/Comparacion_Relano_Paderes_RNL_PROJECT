export interface PositionColumns {
  position_id: number;
  position_name: string;
  position_description?: string;
  status: "Active" | "Inactive";
  created_at: string;
  updated_at: string;
  deleted_at?: string | null;
}

export interface PositionFieldErrors {
  position_name?: string[];
  position_description?: string[];
  status?: string[];
}

export interface PositionPaginatedResponse {
  data: PositionColumns[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export interface DashboardStats {
  stats: {
    total: number;
    active: number;
    inactive: number;
    deleted: number;
  };
  recent_positions: PositionColumns[];
  activity_overview: { date: string; count: number }[];
}
