# YouTube Lite — Chrome / Brave Edition

## இது என்ன
Chrome (Android) மற்றும் Brave-இல் install ஆகும் lightweight PWA.
இரண்டு playback modes:

1. **Native YouTube** — அதிகாரப்பூர்வ YouTube. Ads வரும் (Brave Shields / DNS தேவை).
2. **Ad-Free** — Invidious / Piped (third-party proxy). Ads block ஆகும்.

## முக்கிய உண்மை (தயவுசெய்து படிக்கவும்)
- **PWA மட்டும் Chrome-இல் YouTube ads-ஐ நேரடியாக block செய்ய முடியாது.**
  YouTube ads same-origin-இல் வருகின்றன; service worker external requests-ஐ intercept செய்ய முடியாது.
- "Ad-Free" mode **Invidious / Piped** என்ற third-party proxy-ஐ பயன்படுத்துகிறது.
  இது YouTube அல்ல; server reliability, availability மாறக்கூடும். தனிப்பட்ட தரவு அந்த server-க்கு செல்லும்.
- **Chrome + YouTube app அனைத்திலும் ads block வேண்டுமா?** DNS அமைக்கவும்:
  - [AdGuard DNS](https://adguard-dns.io/) → `94.140.14.14`, `94.140.15.15`
  - [NextDNS](https://nextdns.io/) → custom profile
  - Android: Settings → Network → Private DNS → hostname (`xxxx.dns.nextdns.io`)
- Brave-இல் Native mode + Shields ON சிறந்த combo.

## Chrome-இல் install
1. HTTPS host-இல் deploy (GitHub Pages).
2. Chrome-இல் URL திறக்கவும்.
3. Menu → **Add to Home screen** / **Install app**.
4. `icon-192.png`, `icon-512.png` **PNG** files அவசியம் (SVG மட்டும் போதாது).
5. `manifest.webmanifest` valid ஆக இருக்க வேண்டும்.

## Ad-Free mode உபயோகம்
1. Mode toggle → **Ad-Free**.
2. Instance தேர்வு செய்யவும் (yewtu.be, piped.video, …).
3. Search / tiles → proxy வழியாக YouTube திறக்கும்; ads block ஆகும்.
4. Instance வேலை செய்யவில்லை என்றால் ↻ refresh அழுத்தவும்.

## கோப்புகள்
- `index.html` — UI + mode toggle
- `styles.css` — dark responsive UI
- `app.js` — search, mode, instances, install prompt
- `sw.js` — same-origin shell cache மட்டும் (YouTube/Invidious/Piped-ஐ touch செய்யாது)
- `manifest.webmanifest` — PWA metadata (PNG icons தேவை)

## வரம்புகள்
- Native mode-இல் ads வரும்.
- Invidious/Piped instances தற்காலிகமாக down ஆகலாம்.
- YouTube Music-க்கு ad-free option இல்லை (Invidious-க்கு Music UI இல்லை); DNS பயன்படுத்தவும்.
- இது official YouTube app அல்ல.
