<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Position;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class PositionController extends Controller
{
    public function dashboardStats()
    {
        $total = Position::withTrashed()->count();
        $active = Position::where('status', 'Active')->count();
        $inactive = Position::where('status', 'Inactive')->count();
        $deleted = Position::onlyTrashed()->count();

        $recentPositions = Position::latest()
            ->take(5)
            ->get(['position_id', 'position_name', 'status', 'created_at']);

        $activityOverview = Position::withTrashed()
            ->selectRaw("DATE(created_at) as date, COUNT(*) as count")
            ->where('created_at', '>=', now()->subDays(7))
            ->groupBy('date')
            ->orderBy('date')
            ->get();

        return response()->json([
            'stats' => [
                'total' => $total,
                'active' => $active,
                'inactive' => $inactive,
                'deleted' => $deleted,
            ],
            'recent_positions' => $recentPositions,
            'activity_overview' => $activityOverview,
        ], 200);
    }

    public function loadPositions(Request $request)
    {
        $query = Position::query();

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('position_name', 'like', "%{$search}%")
                    ->orWhere('position_description', 'like', "%{$search}%");
            });
        }

        if ($request->filled('status') && in_array($request->input('status'), ['Active', 'Inactive'])) {
            $query->where('status', $request->input('status'));
        }

        $sortBy = $request->input('sort_by', 'created_at');
        $sortDir = $request->input('sort_dir', 'desc');
        $allowedSort = ['position_name', 'status', 'created_at', 'updated_at'];

        if (in_array($sortBy, $allowedSort)) {
            $query->orderBy($sortBy, $sortDir === 'asc' ? 'asc' : 'desc');
        }

        $perPage = (int) $request->input('per_page', 10);
        if (! in_array($perPage, [10, 25, 50, 100])) {
            $perPage = 10;
        }

        $positions = $query->paginate($perPage);

        return response()->json($positions, 200);
    }

    public function loadTrashedPositions(Request $request)
    {
        $query = Position::onlyTrashed();

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('position_name', 'like', "%{$search}%")
                    ->orWhere('position_description', 'like', "%{$search}%");
            });
        }

        $perPage = (int) $request->input('per_page', 10);
        if (! in_array($perPage, [10, 25, 50, 100])) {
            $perPage = 10;
        }

        $positions = $query->orderBy('deleted_at', 'desc')->paginate($perPage);

        return response()->json($positions, 200);
    }

    public function getPosition($positionId)
    {
        $position = Position::withTrashed()->find($positionId);

        if (! $position) {
            return response()->json(['message' => 'Position not found.'], 404);
        }

        return response()->json(['position' => $position], 200);
    }

    public function storePosition(Request $request)
    {
        $validated = $request->validate([
            'position_name' => ['required', 'string', 'max:100', Rule::unique('tbl_positions', 'position_name')],
            'position_description' => ['nullable', 'string'],
            'status' => ['required', Rule::in(['Active', 'Inactive'])],
        ]);

        $position = Position::create($validated);

        return response()->json([
            'message' => 'Position Created Successfully',
            'position' => $position,
        ], 201);
    }

    public function updatePosition(Request $request, $positionId)
    {
        $position = Position::find($positionId);

        if (! $position) {
            return response()->json(['message' => 'Position not found.'], 404);
        }

        $validated = $request->validate([
            'position_name' => [
                'required',
                'string',
                'max:100',
                Rule::unique('tbl_positions', 'position_name')->ignore($position->position_id, 'position_id'),
            ],
            'position_description' => ['nullable', 'string'],
            'status' => ['required', Rule::in(['Active', 'Inactive'])],
        ]);

        $position->update($validated);

        return response()->json([
            'message' => 'Position Updated Successfully',
            'position' => $position,
        ], 200);
    }

    public function destroyPosition($positionId)
    {
        $position = Position::find($positionId);

        if (! $position) {
            return response()->json(['message' => 'Position not found.'], 404);
        }

        $position->delete();

        return response()->json(['message' => 'Position Deleted Successfully'], 200);
    }

    public function restorePosition($positionId)
    {
        $position = Position::onlyTrashed()->find($positionId);

        if (! $position) {
            return response()->json(['message' => 'Position not found in trash.'], 404);
        }

        $position->restore();

        return response()->json([
            'message' => 'Position Restored Successfully',
            'position' => $position,
        ], 200);
    }

    public function loadAllPositions()
    {
        $positions = Position::where('status', 'Active')
            ->orderBy('position_name')
            ->get(['position_id', 'position_name']);

        return response()->json(['positions' => $positions], 200);
    }
}
