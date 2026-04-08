<?php

namespace App\Mail;

use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;

class AuthorCredentialsMail extends Mailable
{
    public function __construct(
        public string $authorName,
        public string $email,
        public string $password,
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Your Author Account at The Daily Bugle',
        );
    }

    public function content(): Content
    {
        return new Content(
            markdown: 'mail.author-credentials',
        );
    }
}
