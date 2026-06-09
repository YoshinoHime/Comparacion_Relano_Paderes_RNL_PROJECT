<?php

namespace Database\Seeders;

use App\Models\Gender;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        Gender::create(['gender' => 'Male']);
        Gender::create(['gender' => 'Female']);
        Gender::create(['gender' => 'Prefer Not to Say']);

        User::create([
            'first_name' => 'John',
            'middle_name' => 'Santos',
            'last_name' => 'Doe',
            'suffix_name' => null,
            'gender_id' => 1,
            'birth_date' => '1990-05-15',
            'age' => 34,
            'username' => 'johndoe',
            'password' => Hash::make('johndoe'),
            'is_deleted' => false
        ]);

        User::create([
            'first_name' => 'Jane',
            'middle_name' => 'Marie',
            'last_name' => 'Smith',
            'suffix_name' => null,
            'gender_id' => 2,
            'birth_date' => '1992-03-20',
            'age' => 32,
            'username' => 'janesmith',
            'password' => Hash::make('janesmith'),
            'is_deleted' => false
        ]);

        User::create([
            'first_name' => 'Bob',
            'middle_name' => 'Robert',
            'last_name' => 'Johnson',
            'suffix_name' => null,
            'gender_id' => 1,
            'birth_date' => '1985-07-10',
            'age' => 38,
            'username' => 'bobjohnson',
            'password' => Hash::make('bobjohnson'),
            'is_deleted' => false
        ]);
    }
}
