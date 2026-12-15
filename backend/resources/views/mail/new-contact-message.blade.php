New project brief from the Palapa Digital website

Name: {!! $contact->name !!}
Email: {!! $contact->email !!}
Organization: {!! $contact->organization ?? '-' !!}
Phone: {!! $contact->phone ?? '-' !!}
Service: {!! $contact->service !!}
Budget: {!! $contact->budget !!}
Received: {!! $contact->created_at?->format('d M Y H:i') !!} WIB

{!! $contact->message !!}
