<?php

namespace Database\Seeders;

use App\Models\Position;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $positions = [
            ['position_name' => 'Barista', 'position_description' => 'Prepares coffee and beverages', 'status' => 'Active'],
            ['position_name' => 'Cashier', 'position_description' => 'Handles customer transactions', 'status' => 'Active'],
            ['position_name' => 'Manager', 'position_description' => 'Oversees cafe operations', 'status' => 'Active'],
            ['position_name' => 'Pastry Chef', 'position_description' => 'Prepares baked goods', 'status' => 'Active'],
            ['position_name' => 'Server', 'position_description' => 'Serves customers at tables', 'status' => 'Inactive'],
        ];

        foreach ($positions as $position) {
            Position::create($position);
        }

        User::create([
            'first_name' => 'Cornelia',
            'last_name' => 'Admin',
            'username' => 'admin',
            'password' => Hash::make('admin123'),
            'birth_date' => '1990-01-15',
            'age' => 36,
            'position_id' => 3,
        ]);
    }
}
