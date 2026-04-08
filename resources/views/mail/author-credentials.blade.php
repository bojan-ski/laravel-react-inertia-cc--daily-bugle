<x-mail::message>
# Hello {{ $authorName }},

An author account has been created for you at **The Daily Bugle**. Here are your credentials:

<x-mail::table>
| | |
| ----------- | :------------------------ |
| **Email** | {{ $email }} |
| **Password** | {{ $password }} |
</x-mail::table>

Please sign in and change your password at your earliest convenience.

<x-mail::button :url="route('login')">
Sign In
</x-mail::button>

Thanks,<br>
The Daily Bugle Team
</x-mail::message>
