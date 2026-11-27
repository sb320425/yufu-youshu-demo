# 预付有数 · 静态网页演示版

稳定访问地址：https://sb320425.github.io/yufu-youshu-demo/

GitHub 仓库：https://github.com/sb320425/yufu-youshu-demo

网页使用固定的示例数据和测算日期，不会随访问日期实时更新。上线不依赖本机预览服务。

打开 `index.html` 即可浏览。这是一个**点击式网页演示**，用于把界面发给没有微信开发者工具的人查看：

- 首页 → 检查合同 → 示例解析 → 商家关注 → 权益详情 → 报告 的主流程可点击；
- 底部三个 tab：首页 / 我的权益 / 家庭守护；
- 金额、日期、评分、条款均来自项目内虚构示例；
- 真实文件/图片/录音上传、OCR/ASR、家庭远程共享在此静态网页中**未启用**，按钮会提示到小程序或完整服务中使用。

部署：把整个 `web/` 目录上传到任意静态托管（GitHub Pages、Netlify、Cloudflare Pages 等），入口为 `index.html`。不需要 Node 或 Python。

重新生成（需先启动预览服务 `preview/server.js`）：

```powershell
node scripts/build-web.js
```

注意：这是静态导出，不是微信原生小程序，也不是真实合同检查服务。
