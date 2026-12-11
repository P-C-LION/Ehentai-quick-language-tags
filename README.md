# E-Hentai 快速语言标签

一个适用于 E-Hentai 和 ExHentai 画廊详情页的 Tampermonkey 用户脚本，可快速为画廊添加语言标签。

## 功能

在画廊详情页的标签输入框旁显示三个快捷按钮：

- **日本語**：添加 `Japanese` 标签
- **English**：添加 `English` 标签
- **한국어**：添加 `Korean` 标签

点击按钮后，脚本会自动填入对应标签并调用页面原有的 Tag 功能。

## 支持网站

- `https://e-hentai.org/g/*`
- `https://exhentai.org/g/*`

## 安装

1. 在浏览器中安装 [Tampermonkey](https://www.tampermonkey.net/) 或兼容的用户脚本管理器。
2. 打开本仓库中的 `ehentai-quick-language-tags.user.js` 文件。
3. 点击文件页面上的 **Raw**。如果浏览器没有自动提示安装，可复制 Raw 页面的地址，在 Tampermonkey 中新建脚本并粘贴脚本内容。
4. 确认安装后，打开或刷新 E-Hentai / ExHentai 画廊详情页。
5. 后续会上传至greasyfork

## 使用

在画廊详情页的标签输入框旁，点击对应语言按钮即可提交该语言标签。请确认网站已登录，且账号具备添加标签的权限。

## 更新

修改仓库中的 `.user.js` 文件后，Tampermonkey 通常会根据脚本更新设置检查更新。也可以重新打开该文件的 **Raw** 地址并安装新版本。

## 许可

本项目采用 [MIT 许可证](LICENSE)。你可以使用、复制、修改、合并、发布、分发、再许可或销售本项目的副本，但须在副本中保留版权声明和许可证文本。
