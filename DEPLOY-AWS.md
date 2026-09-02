# Deploying CodeLexer on AWS (EC2 + Docker + nginx)

This runs the Next.js app as a standalone Node server in a container, behind
an nginx reverse proxy, with certbot for TLS. No database (the site has none).

## 1. Provision the box

- Launch an EC2 instance: Ubuntu 22.04/24.04, `t3.small` or bigger (2 GB+ RAM
  so `next build` succeeds; you can build elsewhere and skip this need).
- Security group inbound: `22` (SSH, your IP), `80`, `443` (anywhere).
- Point your domain's DNS `A` record (and `www`) at the instance public IP.

## 2. Install Docker

```bash
sudo apt-get update
sudo apt-get install -y ca-certificates curl git
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker $USER   # log out/in after this
```

## 3. Get the code

```bash
git clone https://github.com/Abdullah0157/CodeLexer.git codelexer
cd codelexer
```

## 4. Set the real domain

Edit `nginx/nginx.conf` and replace **both** `codelexer.com www.codelexer.com`
(in the `server_name` lines) and the two `/etc/letsencrypt/live/codelexer.com/`
cert paths with your actual domain.

## 5. Create the server .env (NOT committed)

```bash
cat > .env <<'EOF'
GEMINI_API_KEY=your_gemini_key
GEMINI_API_KEY_FALLBACK=your_second_gemini_key
GEMINI_MODEL=gemini-2.5-flash
NEXT_PUBLIC_GEMINI_MODEL=gemini-2.5-flash
# Optional, warmer/faster voice:
# GEMINI_TTS_VOICE=Sulafat
# ELEVENLABS_API_KEY=...        # if set, used instead of Gemini for TTS
# OPENAI_API_KEY=...
EOF
chmod 600 .env
```

`NEXT_PUBLIC_GEMINI_MODEL` is also read at build time (compose passes it as a
build arg from this file's value, defaulting to `gemini-2.5-flash`).

## 6. Issue the TLS certificate (one time)

nginx's HTTPS block needs certs to exist before it will start, so mint them
first with certbot in standalone mode (nothing else may hold port 80):

```bash
DOMAIN=yourdomain.com
docker run --rm -p 80:80 \
  -v codelexer_certbot_conf:/etc/letsencrypt \
  -v codelexer_certbot_www:/var/www/certbot \
  certbot/certbot certonly --standalone \
  -d "$DOMAIN" -d "www.$DOMAIN" \
  --email you@yourdomain.com --agree-tos --no-eff-email
```

(The volume names are `<project>_certbot_conf` / `_www`; `<project>` is the
compose project name, by default the folder name `codelexer`.)

## 7. Build and start

```bash
docker compose -f docker-compose.prod.yml up -d --build
docker compose -f docker-compose.prod.yml ps
```

Visit `https://yourdomain.com`. Test the agent:

```bash
curl -s -X POST https://yourdomain.com/api/chat \
  -H 'Content-Type: application/json' \
  -d '{"messages":[{"role":"user","content":"hi"}]}'
```

## 8. Updating after a code change

```bash
git pull
docker compose -f docker-compose.prod.yml up -d --build
docker image prune -f          # optional: clear old layers
```

## Notes

- TLS auto-renews: the `certbot` service runs `certbot renew` every 12h; nginx
  picks up the new cert on its next reload (`docker compose exec nginx nginx -s reload`,
  or just restart nginx weekly via cron).
- Logs: `docker compose -f docker-compose.prod.yml logs -f app` (or `nginx`).
- Secrets live only in the server `.env` (git-ignored). Never commit real keys.
- The app listens on `3000` inside the network; only nginx is published to
  `80/443`.
