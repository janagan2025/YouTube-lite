# YouTube Lite – Brave Edition

இது YouTube-இன் மாற்று player அல்ல. Brave Browser வழியாக YouTube / YouTube Music அதிகாரப்பூர்வ தளங்களைத் திறக்கும் installable PWA dashboard.

## முக்கிய வரம்பு
- இந்த PWA தானாக YouTube விளம்பரங்களை நீக்காது.
- இது YouTube network traffic-ஐ proxy செய்யாது; YouTube-இன் விளம்பரங்களை மாற்றவோ மறைக்கவோ முயற்சிக்காது.
- YouTube playback Brave-இல் திறக்கப்படும். Brave Shields தடுக்கக்கூடிய விளம்பரங்கள் மட்டுமே தடுக்கப்படலாம்; YouTube மாற்றங்களால் முடிவுகள் மாறலாம்.
- PWA-ஐ Brave-இல் இருந்து நிறுவ வேண்டும். வேறு browser-இல் நிறுவினால் Brave Shields கிடைக்காது.
- சில Android / Brave பதிப்புகளில் external site navigation PWA-விலிருந்து browser tab-க்கு மாறக்கூடும்.

## Android-இல் பயன்படுத்துவது
1. இந்த project-ஐ HTTPS hosting-இல் publish செய்யவும் (உதா. GitHub Pages). `file://` வழியாக PWA install ஆகாது.
2. Samsung phone-இல் Brave Browser திறந்து அந்த HTTPS URL-ஐச் செல்லவும்.
3. Brave menu → Add to Home screen / Install app என்பதைத் தேர்ந்தெடுக்கவும். கிடைக்கும் menu பெயர் பதிப்பைப் பொறுத்து மாறலாம்.
4. YouTube திறந்தபின் address bar-இல் உள்ள Brave Shields ஐகானைத் தொட்டு Shields இயக்கத்தில் இருப்பதைச் சரிபார்க்கவும்.
5. YouTube-இல் sign in செய்வது விருப்பமானது; தனிப்பட்ட சாதனத்தில் மட்டுமே sign in செய்யவும்.

## Deploy
GitHub repository-க்கு இந்தக் கோப்புகளை upload செய்து GitHub Pages-ஐ இயக்கலாம். HTTPS URL கிடைத்ததும் Brave-இல் திறந்து install செய்யவும்.

## கோப்புகள்
- `index.html` – PWA interface
- `styles.css` – responsive dark UI
- `app.js` – YouTube search + install prompt
- `manifest.webmanifest` – PWA metadata
- `sw.js` – app shell offline cache மட்டும்
