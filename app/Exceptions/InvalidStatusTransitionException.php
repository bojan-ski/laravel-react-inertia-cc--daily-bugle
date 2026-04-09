<?php

namespace App\Exceptions;

use App\Enums\ArticleStatus;
use Illuminate\Http\Request;
use RuntimeException;
use Symfony\Component\HttpFoundation\Response as SymfonyResponse;

class InvalidStatusTransitionException extends RuntimeException
{
    public function __construct(
        public readonly ArticleStatus $from,
        public readonly ArticleStatus $to,
    ) {
        parent::__construct("Invalid status transition from {$from->value} to {$to->value}.");
    }

    public function render(Request $request): SymfonyResponse
    {
        return redirect()->back()->with('error', $this->getMessage());
    }
}
