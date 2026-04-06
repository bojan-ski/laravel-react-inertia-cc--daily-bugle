<?php

namespace Database\Factories;

use App\Enums\ArticleStatus;
use App\Models\Article;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Article>
 */
class ArticleFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::factory()->author(),
            'title' => fake()->sentence(),
            'slug' => fn (array $attributes) => Str::slug($attributes['title']).'-'.fake()->unique()->randomNumber(5),
            'excerpt' => fake()->paragraph(),
            'body' => fake()->paragraphs(5, true),
            'status' => ArticleStatus::Approved,
            'published_at' => fake()->dateTimeBetween('-30 days', 'now'),
        ];
    }

    public function draft(): static
    {
        return $this->state([
            'status' => ArticleStatus::Draft,
            'published_at' => null,
        ]);
    }

    public function pending(): static
    {
        return $this->state([
            'status' => ArticleStatus::Pending,
            'published_at' => null,
        ]);
    }

    public function approved(): static
    {
        return $this->state([
            'status' => ArticleStatus::Approved,
            'published_at' => now(),
        ]);
    }

    public function rejected(): static
    {
        return $this->state([
            'status' => ArticleStatus::Rejected,
            'published_at' => null,
            'rejection_reason' => fake()->sentence(),
        ]);
    }
}
