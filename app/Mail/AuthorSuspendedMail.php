<?php

namespace App\Mail;

use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;

class AuthorSuspendedMail extends Mailable
{
    public function __construct(
        public string $authorName,
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Your Account Has Been Suspended — The Daily Bugle',
        );
    }

    public function content(): Content
    {
        return new Content(
            markdown: 'mail.author-suspended',
        );
    }
}
