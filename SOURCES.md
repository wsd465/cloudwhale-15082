# 素材、代码来源与授权

## 本题创作内容

本题的关卡设计、玩法实现、矢量图形、音效参数、起始工程、自动化验收、说明文档和试玩演示为本次项目使用 AI 辅助制作。未使用第三方角色、外部图包、采样音乐、付费模型或网络素材服务。没有随包分发字体，文字由浏览器选用本机已安装的系统字体绘制。任务摘录来自委托方提供的 #15082 需求，仅用于说明本题。

就交付方有权许可的本题创作内容，允许委托方及其获授权的使用者复制、运行、存储、分发、修改、改写、加工和制作衍生内容，包括用于 AI 模型训练、评测、数据集构建及相关商业使用。此许可不限制下方第三方组件依其原许可享有的权利。原始委托文字的权利仍归原权利人。

| 内容 | 可编辑来源 |
| --- | --- |
| 领航员、云鲸、风铃、远景、云层 | `shared/paint.js`，矢量路径、色值和参数动画 |
| 岛屿、红顶小屋、旗帜、云门 | `shared/harbor.js` |
| 12 个落点、周期、风铃及出口位置 | `shared/route.js` |
| 音效 | `shared/sound.js`，Web Audio 振荡器与音量包络 |
| 起始样例与参考实现 | `starter/`、`reference/` |
| 回放输入与验收程序 | `tests/inputs.js`、`tests/verify.js` 和测试页 |
| 截图、报告与演示 | 本项目在 Chrome 中生成的画面、规则事件和同步合成音效 |

## Phaser 3.90.0

唯一随包分发的第三方运行库为 Phaser 3.90.0。采用 MIT 许可，版权归 Richard Davey、Phaser Studio Inc.。随本包保留[完整版权与许可文本](vendor/LICENSE.md)，分发副本或实质性部分时须保留该声明。

- [上游项目](https://github.com/phaserjs/phaser) · [3.90.0 发布包](https://registry.npmjs.org/phaser/-/phaser-3.90.0.tgz)
- `vendor/phaser.min.js` 与发布包 `package/dist/phaser.min.js` 已逐字节核对一致。SHA-256 为 `e92ddef111ba42e92d316979c732311757093688ea1810591cb7aa2858eba7a7`。
- `vendor/LICENSE.md` 与发布包 `package/LICENSE.md` 已逐字节核对一致。SHA-256 为 `080f3d5539e766bb556df5b8e86c4f5d581ece35c692b80956ca352b84d29134`。

单文件版 Cloudwhale-15082.html 内联同一份项目脚本、Phaser 与 MIT 许可。Python、Node.js、Playwright、Chrome、Edge、录制及编码工具仅用于本地运行、验证或制作，不随工程分发。成品运行时不加载远程脚本、字体或音频，不需要账号、凭证、生产数据或个人信息。
