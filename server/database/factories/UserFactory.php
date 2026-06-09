<?php

namespace Database\Factories;

use App\Models\Gender;
use App\Models\User;
use Faker\Factory as FakerFactory;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Facades\Hash;

/**
 * @extends Factory<User>
 */
class UserFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        static $userCounter = 0;
        $userCounter++;

        $faker = FakerFactory::create();
        $birthDate = $faker->date();
        $age = (int)(date_diff(date_create($birthDate), date_create('now'))->format('%y'));

        return [
            'first_name' => $faker->firstName(),
            'middle_name' => $faker->lastName(),
            'last_name' => $faker->lastName(),
            'suffix_name' => $faker->suffix(),
            'gender_id' => Gender::inRandomOrder()->first()?->gender_id ?? 1,
            'birth_date' => $birthDate,
            'age' => $age,
            'username' => 'user' . $userCounter,
            'password' => Hash::make('sample123'),
            'is_deleted' => false
        ];
    }
}
