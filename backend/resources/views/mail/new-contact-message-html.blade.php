@php
    // WhatsApp link from the phone field: keep digits, turn a local 0 prefix into 62.
    $waNumber = null;
    if ($contact->phone) {
        $digits = preg_replace('/\D+/', '', $contact->phone);
        $waNumber = str_starts_with($digits, '0') ? '62'.substr($digits, 1) : $digits;
    }

    $rows = [
        'Name' => $contact->name,
        'Email' => $contact->email,
        'Organization' => $contact->organization ?? '-',
        'Phone / WhatsApp' => $contact->phone ?? '-',
        'Service' => $contact->service,
        'Budget' => $contact->budget,
        'Received' => $contact->created_at?->format('d M Y, H:i').' WIB',
    ];

    // Every coloured surface below is painted twice: bgcolor/background-color for
    // clients without gradients (Outlook), and a one-colour background-image, which
    // Gmail's dark mode leaves alone, so the blues look the same in light and dark mode.
@endphp
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="light">
    <meta name="supported-color-schemes" content="light">
    <title>Project brief from {{ $contact->name }}</title>
    <style>
        :root { color-scheme: light; }
        /* Gmail only (u + .body): stop dark mode from turning white text dark */
        u + .body .gmail-blend-screen { background: #000; mix-blend-mode: screen; }
        u + .body .gmail-blend-difference { background: #000; mix-blend-mode: difference; }
        @media (max-width: 480px) {
            .px { padding-left: 18px !important; padding-right: 18px !important; }
            .lbl, .val { display: block !important; width: auto !important; }
            .lbl { padding-bottom: 0 !important; font-size: 13px !important; }
            .val { padding-top: 2px !important; }
            .btn { display: block !important; text-align: center !important; margin: 0 0 10px !important; }
        }
    </style>
</head>
<body class="body" style="margin:0;padding:0;background-color:#dbe6ff;background-image:linear-gradient(#dbe6ff,#dbe6ff);font-family:Arial,Helvetica,sans-serif;color:#ffffff;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#dbe6ff" style="background-color:#dbe6ff;background-image:linear-gradient(#dbe6ff,#dbe6ff);">
        <tr>
            <td align="center" style="padding:24px 10px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#102a86"
                       style="max-width:620px;background-color:#102a86;background-image:linear-gradient(#102a86,#102a86);border-radius:16px;overflow:hidden;">

                    {{-- header --}}
                    <tr>
                        <td class="px" bgcolor="#1d4ed8"
                            style="background-color:#1d4ed8;background-image:linear-gradient(135deg,#0b2a8a 0%,#1d4ed8 55%,#3b82f6 100%);padding:30px 30px 26px;">
                            <x-mail.keep-white>
                                <div style="font-size:12px;letter-spacing:3px;text-transform:uppercase;color:#ffffff;opacity:0.75;font-weight:bold;">
                                    Palapa Digital Website
                                </div>
                                <div style="font-size:26px;line-height:1.25;font-weight:bold;color:#ffffff;margin-top:8px;">
                                    New project brief
                                </div>
                                <div style="font-size:15px;line-height:1.5;color:#ffffff;margin-top:6px;">
                                    <span style="opacity:0.8;">from</span> <strong>{{ $contact->name }}</strong>
                                    <span style="opacity:0.8;">&middot; {{ $contact->service }}</span>
                                </div>
                            </x-mail.keep-white>
                        </td>
                    </tr>
                    <tr>
                        <td bgcolor="#60a5fa" style="background-color:#60a5fa;background-image:linear-gradient(#60a5fa,#60a5fa);height:4px;line-height:4px;font-size:0;">&nbsp;</td>
                    </tr>

                    {{-- details --}}
                    <tr>
                        <td class="px" style="padding:24px 30px 6px;">
                            <x-mail.keep-white>
                                <div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#ffffff;opacity:0.7;font-weight:bold;margin-bottom:10px;">
                                    Client details
                                </div>
                            </x-mail.keep-white>
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0"
                                   style="font-size:15px;line-height:1.5;border-radius:10px;border-collapse:separate;overflow:hidden;">
                                @foreach ($rows as $label => $value)
                                    @php $rowBg = $loop->odd ? '#1a3aa8' : '#15329a'; @endphp
                                    <tr>
                                        <td class="lbl" bgcolor="{{ $rowBg }}" @style([
                                            "background-color: {$rowBg}",
                                            "background-image: linear-gradient({$rowBg}, {$rowBg})",
                                            'padding: 10px 14px',
                                            'width: 150px',
                                            'vertical-align: top',
                                        ])>
                                            <x-mail.keep-white>
                                                <span style="color:#ffffff;opacity:0.72;">{{ $label }}</span>
                                            </x-mail.keep-white>
                                        </td>
                                        <td class="val" bgcolor="{{ $rowBg }}" @style([
                                            "background-color: {$rowBg}",
                                            "background-image: linear-gradient({$rowBg}, {$rowBg})",
                                            'padding: 10px 14px',
                                            'vertical-align: top',
                                            'font-weight: bold',
                                            'word-break: break-word',
                                        ])>
                                            <x-mail.keep-white>
                                                @if ($label === 'Email')
                                                    <a href="mailto:{{ $value }}" style="color:#ffffff;text-decoration:underline;">{{ $value }}</a>
                                                @else
                                                    <span style="color:#ffffff;">{{ $value }}</span>
                                                @endif
                                            </x-mail.keep-white>
                                        </td>
                                    </tr>
                                @endforeach
                            </table>
                        </td>
                    </tr>

                    {{-- brief --}}
                    <tr>
                        <td class="px" style="padding:22px 30px 6px;">
                            <x-mail.keep-white>
                                <div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#ffffff;opacity:0.7;font-weight:bold;margin-bottom:10px;">
                                    Project brief
                                </div>
                            </x-mail.keep-white>
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                                <tr>
                                    <td bgcolor="#60a5fa" style="background-color:#60a5fa;background-image:linear-gradient(#60a5fa,#60a5fa);width:4px;font-size:0;line-height:0;">&nbsp;</td>
                                    <td bgcolor="#1e4fd6" style="background-color:#1e4fd6;background-image:linear-gradient(#1e4fd6,#1e4fd6);padding:16px 18px;font-size:15px;line-height:1.65;">
                                        <x-mail.keep-white>
                                            <span style="color:#ffffff;">{!! nl2br(e($contact->message)) !!}</span>
                                        </x-mail.keep-white>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    {{-- actions --}}
                    <tr>
                        <td class="px" style="padding:24px 30px 30px;">
                            <a class="btn" href="mailto:{{ $contact->email }}?subject={{ rawurlencode('Re: your project brief') }}"
                               style="display:inline-block;background-color:#2563eb;background-image:linear-gradient(#2563eb,#2563eb);text-decoration:none;font-weight:bold;font-size:15px;padding:13px 24px;border-radius:10px;margin:0 8px 8px 0;">
                                <x-mail.keep-white><span style="color:#ffffff;">Reply to {{ $contact->name }}</span></x-mail.keep-white>
                            </a>
                            @if ($waNumber)
                                <a class="btn" href="https://wa.me/{{ $waNumber }}"
                                   style="display:inline-block;background-color:#1a3aa8;background-image:linear-gradient(#1a3aa8,#1a3aa8);text-decoration:none;font-weight:bold;font-size:15px;padding:12px 22px;border-radius:10px;border:1px solid #60a5fa;margin:0 0 8px;">
                                    <x-mail.keep-white><span style="color:#ffffff;">Chat on WhatsApp</span></x-mail.keep-white>
                                </a>
                            @endif
                        </td>
                    </tr>

                    {{-- footer --}}
                    <tr>
                        <td class="px" bgcolor="#0b2275" style="background-color:#0b2275;background-image:linear-gradient(#0b2275,#0b2275);padding:16px 30px;font-size:12.5px;line-height:1.5;">
                            <x-mail.keep-white>
                                <span style="color:#ffffff;opacity:0.7;">
                                    Sent automatically from the contact form on the Palapa Digital website.
                                    Replying to this email goes straight to the client.
                                </span>
                            </x-mail.keep-white>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
