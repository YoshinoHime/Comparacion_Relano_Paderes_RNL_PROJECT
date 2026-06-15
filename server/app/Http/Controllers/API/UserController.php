<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class UserController extends Controller
{
    public function loadUsers()
    {
        $users = User::with(['position'])
            ->where('is_deleted', false)
            ->get();

        return response()->json([
            'users' => $users,
        ], 200);
    }

    public function storeUser(Request $request)
    {
        $validated = $request->validate([
            'first_name' => ['required', 'max:55'],
            'middle_name' => ['nullable', 'max:66'],
            'last_name' => ['required', 'max:55'],
            'suffix_name' => ['nullable', 'max:55'],
            'position_id' => ['nullable', 'exists:tbl_positions,position_id'],
            'birth_date' => ['required', 'date'],
            'username' => ['required', 'min:6', 'max:12', Rule::unique('tbl_users', 'username')],
            'password' => ['required', 'min:6', 'max:12', 'confirmed'],
        ]);

        $age = date_diff(date_create($validated['birth_date']), date_create('now'))->y;

        User::create([
            'first_name' => $validated['first_name'],
            'middle_name' => $validated['middle_name'] ?? null,
            'last_name' => $validated['last_name'],
            'suffix_name' => $validated['suffix_name'] ?? null,
            'position_id' => $validated['position_id'] ?? null,
            'birth_date' => $validated['birth_date'],
            'age' => $age,
            'username' => $validated['username'],
            'password' => Hash::make($validated['password']),
        ]);

        return response()->json([
            'message' => 'User Successfully Saved.',
        ], 200);
    }

    public function updateUser(Request $request, $userId)
    {
        $user = User::where('user_id', $userId)->where('is_deleted', false)->first();

        if (! $user) {
            return response()->json(['message' => 'User not found.'], 404);
        }

        $validated = $request->validate([
            'first_name' => ['required', 'max:55'],
            'middle_name' => ['nullable', 'max:55'],
            'last_name' => ['required', 'max:55'],
            'suffix_name' => ['nullable', 'max:55'],
            'position_id' => ['nullable', 'exists:tbl_positions,position_id'],
            'birth_date' => ['required', 'date'],
            'username' => [
                'required',
                'min:6',
                'max:12',
                Rule::unique('tbl_users', 'username')->ignore($user->user_id, 'user_id'),
            ],
        ]);

        $age = date_diff(date_create($validated['birth_date']), date_create('now'))->y;

        $user->update([
            'first_name' => $validated['first_name'],
            'middle_name' => $validated['middle_name'] ?? null,
            'last_name' => $validated['last_name'],
            'suffix_name' => $validated['suffix_name'] ?? null,
            'position_id' => $validated['position_id'] ?? null,
            'birth_date' => $validated['birth_date'],
            'age' => $age,
            'username' => $validated['username'],
        ]);

        return response()->json([
            'message' => 'User Successfully Updated.',
            'user' => $user->load('position'),
        ], 200);
    }

    public function destroyUser($userId)
    {
        $user = User::where('user_id', $userId)->where('is_deleted', false)->first();

        if (! $user) {
            return response()->json(['message' => 'User not found.'], 404);
        }

        $user->update(['is_deleted' => true]);

        return response()->json([
            'message' => 'User Successfully Deleted.',
        ], 200);
    }
}
