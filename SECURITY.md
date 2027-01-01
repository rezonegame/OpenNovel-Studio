# 下载核验与隐私

请从 [OpenNovel Studio 3.1.0 发行页](https://github.com/rezonegame/OpenNovel-Studio/releases/tag/v3.1.0) 下载程序，并保存 [SHA256SUMS.txt](https://github.com/rezonegame/OpenNovel-Studio/releases/download/v3.1.0/SHA256SUMS.txt)。Windows 可在下载目录打开 PowerShell，按需运行下面的命令。

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\OpenNovel-Studio-3.1.0-Windows-x64.exe
Get-FileHash -Algorithm SHA256 -LiteralPath .\OpenNovel-Studio-3.1.0-Portable.html
```

逐字符比对对应文件名的校验值，字母大小写可以忽略。如果不一致，请停止使用并从发行页重新下载。校验值用于比对下载内容。此版 Windows 应用未做代码签名，遇到系统阻止请先核对来源，也可使用便携版。

书架和作品文件留在本机。启用可选 AI 后，明确发送的材料会交给配置的服务。请检查接收方和发送预览。完整作品包包含私人材料，请妥善保存。

[公开反馈](https://github.com/rezonegame/OpenNovel-Studio/issues/new/choose) 请使用最小虚构示例。请勿公开提交凭据、未发表书稿、私人截图或可被滥用的安全细节。


Windows 工作室使用内置公钥校验 .onsu 升级包的 RSA-3072 / SHA-256 签名。切换前生成的本机 ZIP 是未加密的私人备份。模型目录和测试连接仅在点击时请求所选服务，会使用填写的密钥。

私人换机包还可能包含已归档作品、上一稿、已移入回收站的个人灵感、技能和写作偏好。换机包未经加密，不包含连接密钥。停用或忘记规则不会抹去历史快照、旧备份或外部服务已经接收的副本。

## 签名清单

Studio-release.json 列出 Windows 程序、便携 HTML、离线手册和 .onsu 的大小及 SHA-256，Studio-release.sig 是清单的独立签名。两者供发行核验，无需放在 EXE 旁。用户在程序内更新只需确认版本，程序会用内置公钥验证升级包。
