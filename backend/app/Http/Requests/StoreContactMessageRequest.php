<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreContactMessageRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Trim text fields and turn empty optional fields into null before validating.
     */
    protected function prepareForValidation(): void
    {
        $trimmed = [];

        foreach (['name', 'email', 'org', 'phone', 'service', 'budget', 'message', 'website'] as $field) {
            $value = $this->input($field);
            if (is_string($value)) {
                $value = trim($value);
                $trimmed[$field] = $value === '' ? null : $value;
            }
        }

        $this->merge($trimmed);
    }

    /**
     * Rules mirror the checks in frontend/src/components/ContactSection.tsx.
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'min:2', 'max:120'],
            'email' => ['required', 'string', 'email', 'max:191'],
            'org' => ['nullable', 'string', 'max:191'],
            'phone' => ['nullable', 'string', 'max:30', 'regex:/^[+\d][\d\s\-()]{7,}$/'],
            'service' => ['required', 'string', 'max:191'],
            'budget' => ['required', 'string', 'max:100'],
            'message' => ['required', 'string', 'min:15', 'max:5000'],
            'consent' => ['accepted'],
            // Honeypot: real visitors never see or fill this field.
            'website' => ['nullable', 'string', 'max:255'],
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'Enter your name so we know who to reply to.',
            'name.min' => 'Enter your name so we know who to reply to.',
            'email.required' => 'Enter a valid email, for example name@organization.go.id.',
            'email.email' => 'Enter a valid email, for example name@organization.go.id.',
            'phone.regex' => 'Use digits only, for example 0812 3456 7890.',
            'message.required' => 'Add a little more detail (at least 15 characters).',
            'message.min' => 'Add a little more detail (at least 15 characters).',
            'consent.accepted' => 'Tick the box so we can contact you.',
        ];
    }
}
