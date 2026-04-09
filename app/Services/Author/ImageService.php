<?php

namespace App\Services\Author;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Intervention\Image\Format;
use Intervention\Image\Laravel\Facades\Image;

class ImageService
{
    public function upload(UploadedFile $file, string $directory = 'articles'): string
    {
        $filename = Str::uuid().'.webp';
        $path = "{$directory}/{$filename}";

        $image = Image::decode($file)
            ->scaleDown(width: 1200)
            ->encodeUsingFormat(Format::WEBP, quality: 80);

        Storage::disk('public')->put($path, (string) $image);

        $this->storeThumbnail($file, $directory, $filename);

        return $path;
    }

    public function delete(?string $path): void
    {
        if ($path === null) {
            return;
        }

        Storage::disk('public')->delete($path);

        $thumbnailPath = str_replace('articles/', 'articles/thumbnails/', $path);

        if ($thumbnailPath !== $path) {
            Storage::disk('public')->delete($thumbnailPath);
        }
    }

    private function storeThumbnail(UploadedFile $file, string $directory, string $filename): void
    {
        $thumbnail = Image::decode($file)
            ->scaleDown(width: 600)
            ->encodeUsingFormat(Format::WEBP, quality: 70);

        Storage::disk('public')->put("{$directory}/thumbnails/{$filename}", (string) $thumbnail);
    }
}
