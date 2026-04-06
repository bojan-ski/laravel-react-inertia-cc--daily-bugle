<?php

namespace App\Http\Requests\Article;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class ArticleIndexRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'search' => ['nullable', 'string', 'max:100'],
            'sort' => ['nullable', 'string', 'in:newest,oldest'],
        ];
    }

    public function searchTerm(): string
    {
        return trim($this->validated('search') ?? '');
    }

    public function sortDirection(): string
    {
        return $this->validated('sort') ?? 'newest';
    }
}
