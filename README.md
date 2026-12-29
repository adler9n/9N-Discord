<div align="center">

<img src="assets/banner.png" alt="9N Discord — Advanced Message Manager" width="100%">

<br>

[![Install with Tampermonkey](https://img.shields.io/badge/INSTALL%20USERSCRIPT-34F5A4?style=for-the-badge&logo=tampermonkey&logoColor=071B16)](https://raw.githubusercontent.com/adler9n/9N-Discord/main/9N%20Discord%201.0.0.js)
[![Get Tampermonkey](https://img.shields.io/badge/GET%20TAMPERMONKEY-10251D?style=for-the-badge&logo=tampermonkey&logoColor=34F5A4)](https://www.tampermonkey.net/)
[![Source](https://img.shields.io/badge/VIEW%20SOURCE-10251D?style=for-the-badge&logo=github&logoColor=34F5A4)](https://github.com/adler9n/9N-Discord)

<br>

**Filter · Manage · Clean**

*A userscript for managing your Discord message history.*

![Version](https://img.shields.io/badge/version-1.0.0-34F5A4?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-34F5A4?style=flat-square)
![Platform](https://img.shields.io/badge/platform-Discord%20Web-5865F2?style=flat-square)

</div>

---

## ✦ Features

| Feature | Description |
|---|---|
| **Target selection** | Set author, server, and channel IDs, or use the current context buttons. |
| **Advanced filters** | Filter by text, regular expression, links, files, and pinned-message settings. |
| **Date & ID ranges** | Narrow the search with message IDs and date/time boundaries. |
| **Archive import** | Import a supported `messages/index.json` archive. |
| **Spam cleanup** | Scan recent or date-bounded activity, optionally using supplied text and an archive index. |
| **Progress & logs** | Follow operation progress, results, and errors in the activity log. |
| **Adjustable delays** | Configure search and deletion delays. |
| **Streamer mode** | Redact selected sensitive interface values while streaming. |

## 🚀 Installation

### 1. Install Tampermonkey

Install the official Tampermonkey extension for your browser:

<div align="center">

[![Download Tampermonkey](https://img.shields.io/badge/DOWNLOAD%20TAMPERMONKEY-34F5A4?style=for-the-badge&logo=tampermonkey&logoColor=071B16)](https://www.tampermonkey.net/)

</div>

After installation, make sure the extension is enabled.

### 2. Install 9N Discord

Click the installation link below. It opens the raw userscript file from this repository. Tampermonkey should display its userscript installation page.

<div align="center">

[![Install 9N Discord](https://img.shields.io/badge/INSTALL%209N%20DISCORD-34F5A4?style=for-the-badge&logo=discord&logoColor=071B16)](https://raw.githubusercontent.com/adler9n/9N-Discord/main/9N%20Discord%201.0.0.js)

</div>

Review the script details, then choose **Install** in Tampermonkey.

### 3. Open Discord

1. Open [Discord Web](https://discord.com/app) in your desktop browser.
2. Confirm that Tampermonkey is enabled.
3. Open the userscript manager and verify that **9N Discord** is enabled.
4. Open the 9N Discord interface and review the selected target and filters before starting an operation.

### Manual installation

If the install link does not open Tampermonkey:

1. Open the [raw userscript file](https://raw.githubusercontent.com/adler9n/9N-Discord/main/9N%20Discord%201.0.0.js).
2. Copy its contents.
3. Open the Tampermonkey dashboard and create a new userscript.
4. Replace the editor contents with the copied script.
5. Save the script and make sure it is enabled.

## ⚙️ Usage overview

1. Choose the target author, server, or channel.
2. Set any filters and date/message-ID boundaries you need.
3. Review the matching criteria carefully.
4. Start the operation and monitor the activity log.
5. Use **Stop** if you need to interrupt an active operation.

For spam-cleanup workflows, review the scan options and results before confirming any deletion.

## ⚠️ Safety & important notes

> **Deletion can be permanent.** Always verify the target and filters before starting. Use the tool only for content you are authorized to manage.

- Review the source code before installing or running it.
- The script includes an authorization-token field and a button that can fill it from the current browser session. Treat Discord authentication tokens like passwords.
- Never send your token to anyone, include it in an issue, or publish screenshots/logs that expose it.
- Do not install modified copies from untrusted sources.
- This project is independent and is not affiliated with, endorsed by, or sponsored by Discord.
- You are responsible for following Discord's Terms and applicable rules.

## 🧩 Compatibility

- Discord Web in a supported desktop browser.
- Tampermonkey installed and enabled.
- The userscript currently declares matches for Discord web app, channel, and login URLs. Compatibility can change as Discord updates its website.

## 🐛 Issues & contributions

Found a bug or have an improvement?

- [Open an issue](https://github.com/adler9n/9N-Discord/issues)
- Include steps to reproduce the problem and your browser/version.
- Remove tokens, account identifiers, private messages, and other sensitive information from reports and screenshots.

## 📄 License

Distributed under the [MIT License](LICENSE).

## 👤 Author

**adler9n** · [GitHub profile](https://github.com/adler9n)

---

<div align="center">

**9N Discord**  
*Take control of your Discord message history.*

</div>
