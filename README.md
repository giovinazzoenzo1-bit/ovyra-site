# ovyragame.fr — site d'Ovyra

Lien unique des réseaux sociaux : **un seul lien par réseau, pour Android ET iPhone**.

| Bio | Adresse |
|---|---|
| TikTok | https://ovyragame.fr/tiktok |
| Instagram | https://ovyragame.fr/insta |
| YouTube | https://ovyragame.fr/youtube |
| Tout le reste | https://ovyragame.fr (source devinée) |

- Android → Google Play (fiche personnalisée « reseaux » + suivi UTM).
- iPhone hors UE → App Store. iPhone dans l'UE → « Bientôt sur iPhone » + liste « Préviens-moi » (Supabase, projet « ovyra »).
- **Toute la logique est dans `lien.js`.** Le jour où l'App Store ouvre en France : `IPHONE_EUROPE_OUVERT = true`.
- Pages : `tiktok.html`, `insta.html`, `youtube.html` (GitHub Pages les sert sans « .html ») ; `404.html` rattrape les fautes de frappe.
- `confidentialite/` et `app-ads.txt` : copies de giovinazzoenzo1-bit.github.io, prêtes pour le jour où ovyragame.fr deviendra le site officiel des fiches des stores.
