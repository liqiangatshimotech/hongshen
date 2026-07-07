# 弘晟国际官网部署说明

## 项目概况

- 站点域名: `https://hsgj.shimo.store/`
- 服务器: `root@59.110.229.83`
- 本地构建目录: `dist/`
- 远端站点目录: `/var/www/hsgj.shimo.store`
- Nginx 配置: `/etc/nginx/sites-available/hsgj.shimo.store`
- Nginx 启用链接: `/etc/nginx/sites-enabled/hsgj.shimo.store`
- 本地 Nginx 配置备份: `deploy/nginx-hsgj.shimo.store.conf`

## 本地更新流程

修改站点数据、模板或样式后，先在本地重新构建:

```bash
npm run build
```

构建会重新生成完整静态站点到 `dist/`。

## 部署到服务器

上传最新静态文件:

```bash
rsync -a --delete dist/ root@59.110.229.83:/var/www/hsgj.shimo.store/
```

如修改了 Nginx 配置，同时上传配置:

```bash
rsync -a deploy/nginx-hsgj.shimo.store.conf root@59.110.229.83:/etc/nginx/sites-available/hsgj.shimo.store
```

然后在服务器上修正权限、测试并重载 Nginx:

```bash
ssh root@59.110.229.83 'chown -R root:root /var/www/hsgj.shimo.store && nginx -t && systemctl reload nginx'
```

## 线上验证

```bash
curl --noproxy "*" -I https://hsgj.shimo.store/
curl --noproxy "*" -I https://hsgj.shimo.store/product_detail/14.html
curl --noproxy "*" -I https://hsgj.shimo.store/assets/styles.css
```

预期首页和详情页返回 `HTTP/1.1 200 OK`，HTTP 会自动 301 跳转到 HTTPS。

## HTTPS 证书

- 证书工具: Certbot
- 证书路径: `/etc/letsencrypt/live/hsgj.shimo.store/fullchain.pem`
- 私钥路径: `/etc/letsencrypt/live/hsgj.shimo.store/privkey.pem`
- 当前证书到期日: `2026-09-16`
- 服务器已有 `certbot.timer` 自动续期。

查看证书状态:

```bash
ssh root@59.110.229.83 'certbot certificates -d hsgj.shimo.store'
```

查看自动续期定时器:

```bash
ssh root@59.110.229.83 'systemctl list-timers --all | grep -i certbot || true'
```

## 重要注意

- `hsgj.shimo.store` 公共 DNS 已解析到 `59.110.229.83`。
- 本机若开启代理，`dig hsgj.shimo.store` 可能显示 `198.18.x.x` fake-ip；以公共 DNS 为准:

```bash
dig @8.8.8.8 +short hsgj.shimo.store A
dig @223.5.5.5 +short hsgj.shimo.store A
```

- 站点使用外部图片与图标 CDN，线上环境需要能访问 `images.unsplash.com` 和 `cdn.jsdelivr.net`。
