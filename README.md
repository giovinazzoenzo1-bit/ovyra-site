# ovyra.fr — site d'Ovyra

Lien unique des réseaux sociaux : **un seul lien par réseau, pour Android ET iPhone**.

| Bio | Adresse |
|---|---|
| TikTok | https://ovyra.fr/tiktok |
| Instagram | https://ovyra.fr/insta |
| YouTube | https://ovyra.fr/youtube |
| Tout le reste | https://ovyra.fr (source devinée) |

- Android → Google Play (fiche personnalisée « reseaux » + suivi UTM).
- iPhone hors UE → App Store. iPhone dans l'UE → « Bientôt sur iPhone » + liste « Préviens-moi » (Supabase, projet « ovyra »).
- **Toute la logique est dans `lien.js`.** Le jour où l'App Store ouvre en France : `IPHONE_EUROPE_OUVERT = true`.
- Pages : `tiktok.html`, `insta.html`, `youtube.html` (GitHub Pages les sert sans « .html ») ; `404.html` rattrape les fautes de frappe.
- `confidentialite/` et `app-ads.txt` : copies de giovinazzoenzo1-bit.github.io, prêtes pour le jour où ovyra.fr deviendra le site officiel des fiches des stores.
