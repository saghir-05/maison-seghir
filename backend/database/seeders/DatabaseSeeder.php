<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call(CatalogSeeder::class);

        User::query()->updateOrCreate(
            ['email' => 'admin@maisonseghir.local'],
            ['name' => 'Maison Seghir Admin', 'password' => 'password', 'is_admin' => true]
        );
    }
}
