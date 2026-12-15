{{--
    Keeps white text white in Gmail's dark mode (iOS inverts text colours but not
    background images). The two blend layers cancel out everywhere else; the matching
    CSS lives in the email's <style> and only targets Gmail via "u + .body".
--}}
<div class="gmail-blend-screen"><div class="gmail-blend-difference">{{ $slot }}</div></div>
