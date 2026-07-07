# AGENTS.md

## Project

This is the Nova Class static teaching platform demo. There is no build step.

- Front page source: `front.html`
- Admin page source: `admin.html`
- Shared static assets: `assets/`

## Feature Map Maintenance

When changing or adding any platform functionality under `/Users/lq/Documents/project/教学平台/NovaClass`, also update the NovaClass feature mind map in Feishu:

https://e1cq4reqnuu.feishu.cn/wiki/MWtYwbem0iGZkdkxl2ecGarunig?from=from_copylink

Keep the mind map aligned with the actual frontend, admin, workflow, and role changes introduced by the code update.

## Production Deployment

- Server IP: `59.110.229.83`
- SSH user: `root`
- Domain: `hsdemo.shimo.store`
- Front page URL: `https://hsdemo.shimo.store/`
- Admin page URL: `https://hsdemo.shimo.store/admin`

Server file layout:

- Web root: `/var/www/hsdemo.shimo.store`
- Front page: `/var/www/hsdemo.shimo.store/index.html`
- Admin page: `/var/www/hsdemo.shimo.store/admin/index.html`
- Assets: `/var/www/hsdemo.shimo.store/assets/`

Nginx:

- Local config copy: `deploy/hsdemo.shimo.store.nginx`
- Server config: `/etc/nginx/sites-available/hsdemo.shimo.store`
- Enabled symlink: `/etc/nginx/sites-enabled/hsdemo.shimo.store`
- Access log: `/var/log/nginx/hsdemo.shimo.store.access.log`
- Error log: `/var/log/nginx/hsdemo.shimo.store.error.log`

HTTPS:

- Managed by Certbot / Let's Encrypt.
- Certificate path: `/etc/letsencrypt/live/hsdemo.shimo.store/fullchain.pem`
- Key path: `/etc/letsencrypt/live/hsdemo.shimo.store/privkey.pem`
- HTTP is configured to redirect to HTTPS.

## Update Static Files

Run from this project directory:

```sh
rsync -a front.html root@59.110.229.83:/var/www/hsdemo.shimo.store/index.html
rsync -a admin.html root@59.110.229.83:/var/www/hsdemo.shimo.store/admin/index.html
rsync -a assets root@59.110.229.83:/var/www/hsdemo.shimo.store/
ssh root@59.110.229.83 'chown -R root:root /var/www/hsdemo.shimo.store'
```

No Nginx reload is needed when only HTML or assets change.

## Update Nginx Config

If `deploy/hsdemo.shimo.store.nginx` changes, sync it and reload Nginx:

```sh
rsync -a deploy/hsdemo.shimo.store.nginx root@59.110.229.83:/etc/nginx/sites-available/hsdemo.shimo.store
ssh root@59.110.229.83 'nginx -t'
ssh root@59.110.229.83 'systemctl reload nginx'
```

If Certbot modifies the server config, sync the final server config back locally:

```sh
rsync -a root@59.110.229.83:/etc/nginx/sites-available/hsdemo.shimo.store deploy/hsdemo.shimo.store.nginx
```

## Verify Deployment

```sh
curl -I https://hsdemo.shimo.store/
curl -I https://hsdemo.shimo.store/admin
curl -I https://hsdemo.shimo.store/admin/
curl -I https://hsdemo.shimo.store/assets/login-map.png
```

Expected:

- `/` returns `200 OK`.
- `/admin` and `/admin/` return `200 OK`.
- Static assets return `200 OK`.
- `http://hsdemo.shimo.store/` returns `301` to HTTPS.
