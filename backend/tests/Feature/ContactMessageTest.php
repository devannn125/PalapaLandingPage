<?php

namespace Tests\Feature;

use App\Mail\NewContactMessage;
use App\Models\ContactMessage;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class ContactMessageTest extends TestCase
{
    use RefreshDatabase;

    private function validPayload(array $overrides = []): array
    {
        return array_merge([
            'name' => '  Rina Kusuma ',
            'email' => 'rina@organization.go.id',
            'org' => 'Dinas Kominfo Kota',
            'phone' => '0812 3456 7890',
            'service' => 'Data Analytics & Business Intelligence',
            'budget' => 'Rp 100–500 million',
            'message' => 'We need a dashboard for our regional data by March.',
            'website' => '',
            'consent' => true,
        ], $overrides);
    }

    public function test_valid_submission_is_stored(): void
    {
        $this->postJson('/api/contact', $this->validPayload())
            ->assertCreated()
            ->assertJsonStructure(['message']);

        $this->assertDatabaseHas('contact_messages', [
            'name' => 'Rina Kusuma',
            'email' => 'rina@organization.go.id',
            'organization' => 'Dinas Kominfo Kota',
            'phone' => '0812 3456 7890',
            'budget' => 'Rp 100–500 million',
            'consent' => true,
            'status' => ContactMessage::STATUS_NEW,
        ]);
    }

    public function test_optional_fields_can_be_empty(): void
    {
        $this->postJson('/api/contact', $this->validPayload(['org' => '', 'phone' => '']))
            ->assertCreated();

        $this->assertDatabaseHas('contact_messages', ['organization' => null, 'phone' => null]);
    }

    public function test_invalid_submission_returns_field_errors(): void
    {
        $this->postJson('/api/contact', [
            'name' => 'R',
            'email' => 'not-an-email',
            'phone' => 'abc',
            'message' => 'too short',
            'consent' => false,
        ])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['name', 'email', 'phone', 'message', 'consent', 'service', 'budget']);

        $this->assertDatabaseCount('contact_messages', 0);
    }

    public function test_honeypot_submission_is_not_stored(): void
    {
        $this->postJson('/api/contact', $this->validPayload(['website' => 'http://spam.example']))
            ->assertCreated();

        $this->assertDatabaseCount('contact_messages', 0);
    }

    public function test_team_is_emailed_when_notify_address_is_set(): void
    {
        Mail::fake();
        $this->withoutDefer();
        config(['services.contact.notify_email' => 'team@palapa.test']);

        $this->postJson('/api/contact', $this->validPayload())->assertCreated();

        Mail::assertSent(NewContactMessage::class, function (NewContactMessage $mail) {
            return $mail->hasTo('team@palapa.test')
                && $mail->hasReplyTo('rina@organization.go.id')
                && $mail->hasSubject('Project brief from Rina Kusuma');
        });
    }

    public function test_mail_failure_does_not_lose_the_submission(): void
    {
        $this->withoutDefer();
        config([
            'services.contact.notify_email' => 'team@palapa.test',
            'mail.default' => 'smtp',
            'mail.mailers.smtp.host' => '127.0.0.1',
            'mail.mailers.smtp.port' => 1, // nothing listens here, so sending fails
            'mail.mailers.smtp.timeout' => 2,
        ]);

        $this->postJson('/api/contact', $this->validPayload())->assertCreated();

        $this->assertDatabaseCount('contact_messages', 1);
    }

    public function test_email_html_shows_the_brief_and_escapes_input(): void
    {
        $contact = new ContactMessage($this->validPayload([
            'name' => 'Rina <script>alert(1)</script>',
            'message' => "Line one\nLine two & more",
        ]) + ['organization' => 'Dinas Kominfo Kota']);
        $contact->created_at = now();

        $html = (new NewContactMessage($contact))->render();

        $this->assertStringContainsString('Data Analytics &amp; Business Intelligence', $html);
        $this->assertStringContainsString('Dinas Kominfo Kota', $html);
        $this->assertStringContainsString('Line one<br />', $html);
        $this->assertStringContainsString('Line two &amp; more', $html);
        $this->assertStringNotContainsString('<script>', $html);
        $this->assertStringContainsString('&lt;script&gt;', $html);
    }

    public function test_no_email_is_sent_without_notify_address(): void
    {
        Mail::fake();
        $this->withoutDefer();
        config(['services.contact.notify_email' => null]);

        $this->postJson('/api/contact', $this->validPayload())->assertCreated();

        Mail::assertNothingSent();
    }

    public function test_submissions_are_rate_limited(): void
    {
        for ($i = 0; $i < 5; $i++) {
            $this->postJson('/api/contact', $this->validPayload())->assertCreated();
        }

        $this->postJson('/api/contact', $this->validPayload())->assertTooManyRequests();
    }

    public function test_cors_allows_the_frontend_origin(): void
    {
        $this->withHeaders([
            'Origin' => 'http://localhost:5173',
            'Access-Control-Request-Method' => 'POST',
        ])->options('/api/contact')
            ->assertHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
    }
}
