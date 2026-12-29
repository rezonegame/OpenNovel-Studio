# OpenNovel Studio · 小说写作工作室

**1.3 Beta 1　公开测试版**

写到第三章，你让沈青说出了船票的秘密。她什么时候知道的？选中这句话，打开线索簿，沿着已登记的引文回到前文，看看她当时知道了什么，又有哪些事只是她的猜测。

OpenNovel Studio 面向中文小说作者。你可以直接写正文，也可以先在画板上排一场戏。书稿保存在本机，断网可写，无需账号，AI 默认关闭。

<!-- update -->
从「议题与技能」打开一个问题，原句留在眼前。同一道题可以带到不同的外部助手，再把回答带回来并排看。技能规定检查步骤，哪些材料可以带走、哪些回答值得留下，都由作者决定。
<!-- end -->

| 下载 | 适用环境 | 启动方法 |
| --- | --- | --- |
| [Windows x64 桌面版](https://github.com/rezonegame/OpenNovel-Studio/releases/download/v1.3.0-beta.1/OpenNovel-Studio-1.3.0-beta.1-Windows-x64.exe) | Windows x64，需 .NET Framework 4.8 和 WebView2 | 双击下载的 EXE |
| [单 HTML 便携版](https://github.com/rezonegame/OpenNovel-Studio/releases/download/v1.3.0-beta.1/OpenNovel-Studio-1.3.0-beta.1-Portable.html) | 桌面版 Edge 或 Chrome | 固定路径后用浏览器打开 HTML |

Windows 程序尚未签名。程序和离线手册可分别下载。请从表中选择一个版本，GitHub 自动生成的 Source code 压缩包只含公开资料。

[发行页](https://github.com/rezonegame/OpenNovel-Studio/releases/tag/v1.3.0-beta.1) · [在线使用手册](docs/manual/README.md) · [下载离线图文手册](https://github.com/rezonegame/OpenNovel-Studio/releases/download/v1.3.0-beta.1/OpenNovel-Manual-1.3.0-beta.1.html) · [备份与恢复](docs/UPGRADE.md) · [核对下载文件](SECURITY.md)

> 初次使用建议从《潮汐邮局》开始。换设备、移动 HTML、清理浏览器数据或升级前，请在「作品」中逐本导出作品包 ZIP。

![《潮汐邮局》的写作页，左侧选章，中间写稿，右侧保留本章议题与关联资料](docs/manual/writing.png)

## 从写下一句到交出全稿

- **接着写**　按 Ctrl + J 找回最近动笔的章节和未处理批注。按 Ctrl + F 查原句，可限定到光标处。
- **与助手协作**　在「议题与技能」里选择步骤，核对材料后逐项委托。回复由你决定是否收录，协作设置可查看本次请求记录。
- **给读者和编辑不同的稿子**　用「限读与回读」限定试读范围，用「修订与交付」导出 Markdown、TXT、DOCX 或 EPUB 净稿。
- **换设备继续写**　在「作品 → 备份核验与恢复」检查下载的作品 ZIP，比较章节差异，再恢复为独立副本。

[1.3 Beta 1 发行说明与已知限制](docs/RELEASE-1.3.0-beta.1.md) · [旧版 0.5 Beta 1](https://github.com/rezonegame/OpenNovel-Studio/releases/tag/v0.5.0-beta.1)

## 用《潮汐邮局》试写一章

1. **构思**　在灵感画板上写下「谁把明天的票寄到了今天？」。转为场景，记下人物想得到什么、什么挡住了她、最后发生了什么变化。
2. **写作**　选中第一章的「船票」，在「线索簿」登记铺垫。再把「明天的日期」记作沈青的怀疑。把光标移到更早的位置，看看那时已有几条依据。
3. **试读**　给拿不准的句子加批注，试写另一个版本，再放回章里通读。也可以跟着[一句话的三种读法](docs/WRITING.md)练习区分作者、人物与读者的视角。

## 作者决定哪些内容进入作品

本地练习可以独立使用。想要另一种看法时，可自行配置兼容的 AI 服务。发送前核对材料和接收方，收到建议后由你决定是否采纳。线索簿按作者登记的引文查询，无法自动判断人物是否说谎。

每章正文保存为 Markdown，章序、关系、批注和线索等保存在作品包的 JSON 中。交给读者时请导出全书 Markdown 并检查正文，完整 ZIP 含私人材料。

## 问题与建议

[报告问题或提出写作建议](https://github.com/rezonegame/OpenNovel-Studio/issues/new/choose) · [查看已有反馈](https://github.com/rezonegame/OpenNovel-Studio/issues) · [同系列的桌游设计工作室](https://github.com/rezonegame/OpenTableGame-Studio)

反馈公开可见。请说明软件版本、设备和复现步骤，用虚构例句代替真实书稿，不要上传备份、密钥或含私人信息的截图。
