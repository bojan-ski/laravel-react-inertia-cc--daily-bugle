<?php

namespace Tests\Feature\Article;

use App\Models\Article;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class FeaturedImageUploadTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        Storage::fake('public');
    }

    public function test_author_can_create_article_with_featured_image(): void
    {
        $author = User::factory()->author()->create();

        $response = $this->actingAs($author)->post('/author/articles', [
            'title' => 'Article With Image',
            'body' => 'Some body content.',
            'featured_image' => UploadedFile::fake()->image('photo.jpg', 2000, 1500),
            'submit_for_approval' => false,
        ]);

        $response->assertRedirect('/author/articles');

        $article = Article::where('title', 'Article With Image')->first();
        $this->assertNotNull($article->featured_image);
        $this->assertStringEndsWith('.webp', $article->featured_image);
    }

    public function test_image_is_stored_in_articles_directory(): void
    {
        $author = User::factory()->author()->create();

        $this->actingAs($author)->post('/author/articles', [
            'title' => 'Storage Test',
            'body' => 'Body content.',
            'featured_image' => UploadedFile::fake()->image('photo.jpg', 2000, 1500),
            'submit_for_approval' => false,
        ]);

        $article = Article::where('title', 'Storage Test')->first();

        Storage::disk('public')->assertExists($article->featured_image);
    }

    public function test_thumbnail_is_created_in_thumbnails_directory(): void
    {
        $author = User::factory()->author()->create();

        $this->actingAs($author)->post('/author/articles', [
            'title' => 'Thumbnail Test',
            'body' => 'Body content.',
            'featured_image' => UploadedFile::fake()->image('photo.jpg', 2000, 1500),
            'submit_for_approval' => false,
        ]);

        $article = Article::where('title', 'Thumbnail Test')->first();
        $thumbnailPath = str_replace('articles/', 'articles/thumbnails/', $article->featured_image);

        Storage::disk('public')->assertExists($thumbnailPath);
    }

    public function test_article_stores_relative_path(): void
    {
        $author = User::factory()->author()->create();

        $this->actingAs($author)->post('/author/articles', [
            'title' => 'Path Test',
            'body' => 'Body content.',
            'featured_image' => UploadedFile::fake()->image('photo.png', 800, 600),
            'submit_for_approval' => false,
        ]);

        $article = Article::where('title', 'Path Test')->first();

        $this->assertStringStartsWith('articles/', $article->featured_image);
        $this->assertStringEndsWith('.webp', $article->featured_image);
    }

    public function test_author_can_update_article_with_new_image(): void
    {
        $author = User::factory()->author()->create();

        $this->actingAs($author)->post('/author/articles', [
            'title' => 'Update Image Test',
            'body' => 'Body content.',
            'featured_image' => UploadedFile::fake()->image('old.jpg', 2000, 1500),
            'submit_for_approval' => false,
        ]);

        $article = Article::where('title', 'Update Image Test')->first();
        $oldImagePath = $article->featured_image;

        $this->actingAs($author)->put("/author/articles/{$article->id}", [
            'title' => 'Update Image Test',
            'body' => 'Updated body.',
            'featured_image' => UploadedFile::fake()->image('new.jpg', 1800, 1200),
        ]);

        $article->refresh();

        $this->assertNotEquals($oldImagePath, $article->featured_image);
        Storage::disk('public')->assertExists($article->featured_image);
        Storage::disk('public')->assertMissing($oldImagePath);
    }

    public function test_author_can_remove_featured_image(): void
    {
        $author = User::factory()->author()->create();

        $this->actingAs($author)->post('/author/articles', [
            'title' => 'Remove Image Test',
            'body' => 'Body content.',
            'featured_image' => UploadedFile::fake()->image('photo.jpg', 2000, 1500),
            'submit_for_approval' => false,
        ]);

        $article = Article::where('title', 'Remove Image Test')->first();
        $imagePath = $article->featured_image;

        $this->actingAs($author)->put("/author/articles/{$article->id}", [
            'title' => 'Remove Image Test',
            'body' => 'Body content.',
            'remove_featured_image' => true,
        ]);

        $article->refresh();

        $this->assertNull($article->featured_image);
        Storage::disk('public')->assertMissing($imagePath);
    }

    public function test_deleting_article_deletes_image_files(): void
    {
        $author = User::factory()->author()->create();

        $this->actingAs($author)->post('/author/articles', [
            'title' => 'Delete Test',
            'body' => 'Body content.',
            'featured_image' => UploadedFile::fake()->image('photo.jpg', 2000, 1500),
            'submit_for_approval' => false,
        ]);

        $article = Article::where('title', 'Delete Test')->first();
        $imagePath = $article->featured_image;
        $thumbnailPath = str_replace('articles/', 'articles/thumbnails/', $imagePath);

        $this->actingAs($author)->delete("/author/articles/{$article->id}");

        Storage::disk('public')->assertMissing($imagePath);
        Storage::disk('public')->assertMissing($thumbnailPath);
    }

    public function test_validation_rejects_files_over_2mb(): void
    {
        $author = User::factory()->author()->create();

        $response = $this->actingAs($author)->post('/author/articles', [
            'title' => 'Large File Test',
            'body' => 'Body content.',
            'featured_image' => UploadedFile::fake()->image('large.jpg')->size(3000),
        ]);

        $response->assertSessionHasErrors('featured_image');
    }

    public function test_validation_rejects_non_image_files(): void
    {
        $author = User::factory()->author()->create();

        $response = $this->actingAs($author)->post('/author/articles', [
            'title' => 'Non Image Test',
            'body' => 'Body content.',
            'featured_image' => UploadedFile::fake()->create('document.pdf', 100, 'application/pdf'),
        ]);

        $response->assertSessionHasErrors('featured_image');
    }

    public function test_validation_accepts_jpg_png_webp(): void
    {
        $author = User::factory()->author()->create();

        foreach (['jpg', 'png', 'webp'] as $extension) {
            $response = $this->actingAs($author)->post('/author/articles', [
                'title' => "Image {$extension} Test",
                'body' => 'Body content.',
                'featured_image' => UploadedFile::fake()->image("photo.{$extension}", 800, 600),
                'submit_for_approval' => false,
            ]);

            $response->assertSessionDoesntHaveErrors('featured_image');
        }
    }

    public function test_article_can_be_created_without_featured_image(): void
    {
        $author = User::factory()->author()->create();

        $response = $this->actingAs($author)->post('/author/articles', [
            'title' => 'No Image Article',
            'body' => 'Body content.',
            'submit_for_approval' => false,
        ]);

        $response->assertRedirect('/author/articles');

        $article = Article::where('title', 'No Image Article')->first();
        $this->assertNull($article->featured_image);
    }

    public function test_featured_image_url_returns_null_when_no_image(): void
    {
        $article = Article::factory()->create(['featured_image' => null]);

        $this->assertNull($article->featuredImageUrl());
        $this->assertNull($article->featuredImageThumbnailUrl());
    }

    public function test_featured_image_url_returns_url_when_image_exists(): void
    {
        $article = Article::factory()->create(['featured_image' => 'articles/test.webp']);

        $this->assertNotNull($article->featuredImageUrl());
        $this->assertStringContainsString('articles/test.webp', $article->featuredImageUrl());
    }
}
