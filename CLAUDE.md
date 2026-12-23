# 灰皮书中文站

vvvv 官方文档 *The Gray Book* 的中文译本，Docusaurus 站点，部署在 thegraybook.nodenodenode.net（Vercel，push 到 main 自动构建）。

## 翻译相关的事，先用 `graybook-translate` skill

凡是翻译、补译、润色、去翻译腔、跟进上游、定术语，**一律先加载 `.claude/skills/graybook-translate/`**，按它的流程走。它整合了 `TRANSLATION-STYLE.md`、`translation/terms.yml`、`MAINTENANCE.md` 和 RED 拍过板的决定。

## 和 RED 沟通

- 一律用中文汇报、总结、提问。
- vvvv 界面上的名字和 vvvv 自己起的功能名写英文（IOBox、NodeBrowser、Packman、Pack……），不硬造中文。

## 常用命令

```bash
npm run gb:upstream && npm run gb:status   # 上游有什么变化
npm run gb:diff [上游路径]                 # 具体改了什么
npm run gb:check-terms && npm run gb:check-anchors && npm run build   # 提交前三道门槛
```

完整命令表见 `MAINTENANCE.md` §七。
