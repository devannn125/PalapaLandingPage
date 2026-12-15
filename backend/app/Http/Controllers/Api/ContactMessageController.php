<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreContactMessageRequest;
use App\Mail\NewContactMessage;
use App\Models\ContactMessage;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use Throwable;

use function Illuminate\Support\defer;

class ContactMessageController extends Controller
{
    public function store(StoreContactMessageRequest $request): JsonResponse
    {
        $data = $request->validated();

        // Honeypot filled in: pretend it worked so bots get no signal, but store nothing.
        if (! empty($data['website'])) {
            return $this->accepted();
        }

        $contact = ContactMessage::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'organization' => $data['org'] ?? null,
            'phone' => $data['phone'] ?? null,
            'service' => $data['service'],
            'budget' => $data['budget'],
            'message' => $data['message'],
            'consent' => true,
            'ip_address' => $request->ip(),
            'user_agent' => Str::limit((string) $request->userAgent(), 250, ''),
        ]);

        $this->notifyTeam($contact);

        return $this->accepted();
    }

    private function accepted(): JsonResponse
    {
        return response()->json([
            'message' => 'Thank you, your brief has been received. We will reply within 1-2 working days.',
        ], 201);
    }

    /**
     * Email the team if CONTACT_NOTIFY_EMAIL is set.
     *
     * The send is deferred until after the response has gone out, so the visitor never
     * waits on the mail server. A mail failure must not lose the submission: the
     * message is already saved, so we only log the error.
     */
    private function notifyTeam(ContactMessage $contact): void
    {
        $recipient = config('services.contact.notify_email');

        if (! $recipient) {
            return;
        }

        defer(function () use ($recipient, $contact) {
            try {
                Mail::to($recipient)->send(new NewContactMessage($contact));
            } catch (Throwable $e) {
                report($e);
            }
        });
    }
}
