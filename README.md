# Page Web des événements partagés

Cette page publique affiche uniquement le titre, les horaires, le lieu et le
nom de l'organisateur associés au lien. Les liens expirent après sept jours.
L'acceptation ou le refus d'une invitation (US22) n'est pas inclus dans US21.

## Utilisation locale

1. Modifiez `config.js` si l'API n'est pas accessible sur
   `http://localhost:8080/api/v1`.
2. Depuis ce dossier, lancez un serveur statique, par exemple :

   ```powershell
   python -m http.server 4173
   ```

3. Configurez `INVITATION_PUBLIC_BASE_URL` côté backend avec l'URL de cette
   page.

La page utilise `http://localhost:8080/api/v1` lorsque l'hôte est local.
Renseignez le contenu de `<meta name="agenda-api-base">` dans `index.html` si
l'API est hébergée sur une autre URL.

En production, hébergez cette page en HTTPS et configurez l'URL publique de
l'API ainsi que l'origine autorisée du site dans le backend.
