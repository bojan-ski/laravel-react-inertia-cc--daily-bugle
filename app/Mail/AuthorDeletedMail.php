<?php

namespace App\Mail;

use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;

class AuthorDeletedMail extends Mailable
{
    public function __construct(
        public string $authorName,
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Your Account Has Been Removed — The Daily Bugle',
        );
    }

    public function content(): Content
    {
        return new Content(
            markdown: 'mail.author-deleted',
        );
    }
}
