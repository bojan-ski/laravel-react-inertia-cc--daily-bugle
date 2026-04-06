<?php

namespace Database\Seeders;

use App\Models\Article;
use App\Models\User;
use Illuminate\Database\Seeder;

class ArticleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $author = User::factory()->author()->create([
            'name' => 'Author',
            'email' => 'author@newshub.com',
        ]);

        Article::factory(20)->approved()->recycle($author)->create();
        Article::factory(3)->draft()->recycle($author)->create();
        Article::factory(2)->pending()->recycle($author)->create();
    }
}
