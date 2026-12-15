<?php

use App\Mail\NewContactMessage;
use App\Models\ContactMessage;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;

Artisan::command('contact:test-mail', function () {
    $to = config('services.contact.notify_email');

    if (! $to) {
        $this->error('CONTACT_NOTIFY_EMAIL is empty in .env, so there is nowhere to send to.');

        return 1;
    }

    // An unsaved sample message: nothing is written to the database.
    $sample = new ContactMessage([
        'name' => 'Test Sender',
        'email' => $to,
        'organization' => 'Palapa Digital (test)',
        'phone' => '0812 3456 7890',
        'service' => 'Data Analytics & Business Intelligence',
        'budget' => 'Not sure yet',
        'message' => "This is a test email from `php artisan contact:test-mail`.\nIf you can read this, the contact form can send email.",
    ]);
    $sample->created_at = now();

    $this->line('Sending a test brief to '.$to.' via '.config('mail.default').' ('.config('mail.mailers.smtp.host').')...');

    try {
        Mail::to($to)->send(new NewContactMessage($sample));
    } catch (Throwable $e) {
        $this->error('Sending failed: '.$e->getMessage());
        $this->line('For Gmail, MAIL_PASSWORD must be a 16-character App Password: https://myaccount.google.com/apppasswords');

        return 1;
    }

    $this->info('Sent. Check the inbox (and the Spam folder) of '.$to.'.');
})->purpose('Send a sample contact-form email to CONTACT_NOTIFY_EMAIL');

Artisan::command('contact:list {--limit=20 : How many recent messages to show} {--status= : Only show this status (new, contacted, closed)}', function () {
    $messages = ContactMessage::query()
        ->when($this->option('status'), fn ($q, $status) => $q->where('status', $status))
        ->latest()
        ->limit((int) $this->option('limit'))
        ->get();

    if ($messages->isEmpty()) {
        $this->info('No contact messages yet.');

        return;
    }

    $this->table(
        ['ID', 'Received', 'Name', 'Email', 'Organization', 'Service', 'Budget', 'Status', 'Message'],
        $messages->map(fn (ContactMessage $m) => [
            $m->id,
            $m->created_at?->format('Y-m-d H:i'),
            $m->name,
            $m->email,
            $m->organization ?? '-',
            $m->service,
            $m->budget,
            $m->status,
            Str::limit($m->message, 50),
        ])
    );
})->purpose('Show the most recent contact-form submissions');
