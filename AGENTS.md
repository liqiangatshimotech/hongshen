# AGENTS.md

## 项目关系

本目录下当前有两个相关项目：

- `NovaClass/`：教学平台原型，当前包含学生端页面、管理后台页面和静态资源 `assets/`，没有独立教师端。管理后台承担平台管理能力，也作为后续维护官网动态内容的管理入口；后续教师相关能力会从管理后台按教师角色拆分。
- `hsgjzzy/`：弘晟国际公司官网，当前以静态站点方式构建和部署，线上域名为 `https://hsgj.shimo.store/`。

两者的业务关系：

- `hsgjzzy` 是对外官网展示层。
- `NovaClass` 后台是官网动态化后的内容维护入口。
- 官网的 `博士项目`、`硕士项目`、`院校推荐`、`新闻资讯` 等内容，后续应在 `NovaClass` 后台维护，再同步或生成到 `hsgjzzy` 官网展示。
- 修改官网相关能力时，要同时考虑后台维护入口、官网展示页面、静态生成/同步流程和飞书功能思维导图是否一致。

## 必须同步维护飞书文档

每次修改这两个项目中涉及功能、页面、原型、数据结构、内容维护流程、部署方式或项目关系的内容，都必须同步修改飞书文档：

https://e1cq4reqnuu.feishu.cn/wiki/MWtYwbem0iGZkdkxl2ecGarunig?from=from_copylink

要求：

- 功能变化要更新 NovaClass 平台功能思维导图。
- 官网内容维护变化要说明 `NovaClass` 后台与 `hsgjzzy` 官网之间的对应关系。
- 部署完成后要在飞书文档中追加部署记录，写明部署时间、部署范围、线上地址和验证结果。
- 不要只改代码或原型而漏掉飞书文档。

## 每次改动后的部署要求

凡修改 `NovaClass/` 或 `hsgjzzy/` 中的代码、页面、样式、脚本、数据、资源、原型或会影响线上展示/后台操作的内容，必须在同一轮工作中部署到对应远程服务，并完成线上验证。

如果一次改动同时影响两个项目，两个项目都要部署。

纯说明文档变更如果不影响线上页面或服务，可以不部署，但最终回复中要明确说明“不涉及线上部署”。

## NovaClass 部署信息

- 线上首页：`https://hsdemo.shimo.store/`
- 线上后台：`https://hsdemo.shimo.store/admin/`
- 服务器：`root@59.110.229.83`
- 远程目录：`/var/www/hsdemo.shimo.store`

从根目录 `/Users/lq/Documents/project/教学平台` 执行：

```sh
rsync -a NovaClass/index.html root@59.110.229.83:/var/www/hsdemo.shimo.store/index.html
rsync -a NovaClass/student.html root@59.110.229.83:/var/www/hsdemo.shimo.store/student.html
rsync -a NovaClass/admin.html root@59.110.229.83:/var/www/hsdemo.shimo.store/admin/index.html
rsync -a NovaClass/assets root@59.110.229.83:/var/www/hsdemo.shimo.store/
ssh root@59.110.229.83 'chown -R root:root /var/www/hsdemo.shimo.store'
```

仅修改 HTML 或静态资源时，不需要重载 Nginx。

验证：

```sh
curl -I https://hsdemo.shimo.store/
curl -I https://hsdemo.shimo.store/student.html
curl -I https://hsdemo.shimo.store/admin/
```

## 注意事项

student.html  学生端页面原型
admin/  管理端页面原型；当前也承载未来拆分到教师角色的功能入口

修改功能或者添加功能，都要考虑对学生端和管理后台的相应影响。比如学生端有的功能，管理后台一定要有维护入口；涉及教师使用场景的能力，当前先在管理后台中按角色/权限设计，后续再拆分到教师角色。






## hsgjzzy 部署信息

- 官网地址：`https://hsgj.shimo.store/`
- 服务器：`root@59.110.229.83`
- 本地构建目录：`hsgjzzy/dist/`
- 远程目录：`/var/www/hsgj.shimo.store`

从根目录 `/Users/lq/Documents/project/教学平台` 执行：

```sh
cd hsgjzzy
npm run build
cd ..
rsync -a --delete hsgjzzy/dist/ root@59.110.229.83:/var/www/hsgj.shimo.store/
ssh root@59.110.229.83 'chown -R root:root /var/www/hsgj.shimo.store && nginx -t && systemctl reload nginx'
```

验证：

```sh
curl --noproxy "*" -I https://hsgj.shimo.store/
curl --noproxy "*" -I https://hsgj.shimo.store/assets/styles.css
```

## 工作完成前检查清单

每次结束前必须确认：

- 相关本地文件已修改完成。
- 需要部署的项目已经部署到远程服务。
- 线上 URL 已验证返回正常。
- 飞书文档已同步更新功能变化和部署记录。
- 最终回复中说明修改范围、部署范围、验证结果和飞书文档更新结果。
