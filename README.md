# Put the site online

1. GitHub: create a repository and upload the `public` and `functions` folders, keeping their names and structure. A computer is easiest (drag both folders onto "Add file > Upload files").
2. Cloudflare: Workers & Pages > Create application > Pages > Connect to Git > choose the repository.
   Framework preset: None. Build command: leave empty. Build output directory: `public`. Deploy.
3. Cloudflare: create a D1 database (any name, e.g. portfolio-db) and a KV namespace (e.g. portfolio-files).
4. In your Pages project > Settings:
   - Bindings > Add > D1 database: variable name `DB`
   - Bindings > Add > KV namespace: variable name `FILES`
   - Variables and secrets: add a secret `ADMIN_PASSWORD` (long, at least 12 characters, not used elsewhere)
5. Redeploy (Deployments > latest > Retry deployment). Open your .pages.dev address, click "Admin login" at the bottom and add a test picture.

# Connect sharadchandradahal.com.np

1. Cloudflare: add the domain `sharadchandradahal.com.np` to your account (free plan). Copy the two nameservers shown.
2. register.com.np: create an account and register the domain (free for Nepali citizens; they ask for a citizenship copy). Enter those two nameservers. If you already own it, just change the nameservers.
3. Wait for approval and for Cloudflare to show the domain as Active.
4. Pages project > Custom domains > add `sharadchandradahal.com.np` (and `www.sharadchandradahal.com.np` if you want).

# Using it
Visitors see everything without an account. Only someone with the password can change it. Login lasts 8 hours.
Large JPG/PNG/WEBP pictures are resized automatically. PDFs up to 20 MB.
