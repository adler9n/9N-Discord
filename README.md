<div align="center">

<img src="assets/Banner.png" alt="9N Discord, a message manager for Discord Web" width="100%">

<br><br>

<a href="https://raw.githubusercontent.com/adler9n/9N-Discord/main/9n-discord.user.js"><img src="https://img.shields.io/badge/⚡_INSTALL_NOW-34F5A4?style=for-the-badge&logoColor=071B16" alt="Install 9N Discord" height="44"></a>
&nbsp;
<a href="https://www.tampermonkey.net/"><img src="https://img.shields.io/badge/GET_TAMPERMONKEY-10251D?style=for-the-badge&logo=tampermonkey&logoColor=34F5A4" alt="Get Tampermonkey" height="44"></a>

<br><br>

![Version](https://img.shields.io/badge/version-1.0.0-34F5A4?style=flat-square&labelColor=10251D)
![License](https://img.shields.io/badge/license-MIT-34F5A4?style=flat-square&labelColor=10251D)
![Platform](https://img.shields.io/badge/platform-Discord_Web-5865F2?style=flat-square&labelColor=10251D)
![Stars](https://img.shields.io/github/stars/adler9n/9N-Discord?style=flat-square&color=34F5A4&labelColor=10251D)

### Clean your Discord history. Stay in control.

An emerald-glass userscript for bulk-managing your messages and cleaning up after a hacked account.

[Features](#-features) • [Install](#-installation) • [Usage](#-usage) • [Hacked account](#-hacked-account-recovery) • [Safety](#-safety) • [English](#-english) • [فارسی](#-فارسی) • [Deutsch](#-deutsch)

</div>

---

> [!CAUTION]
> Deletion is **permanent**. Automating a user account is against Discord's Terms of Service and **can get your account banned**. Use it at your own risk, and only on content you are allowed to delete.

## ✦ Features

<table>
<tr>
<td width="50%" valign="top">

### 🎯 Precise targeting
Pick an author, server or channel, or fill them from the page you're on.

### 🔍 Deep filters
Text, regular expression, links, files, pinned messages, date and message-ID ranges.

### 🛡️ Hacked account cleanup
Finds repeated spam or your pasted text, and asks before deleting each group.

</td>
<td width="50%" valign="top">

### 📦 Archive import
Load `messages/index.json` to reach chats from your Discord data package.

### 📊 Live progress
Progress bar, time estimate, color-coded log and adjustable delays.

### 🕶️ Streamer mode
Hides IDs and message contents in the window while you share your screen.

</td>
</tr>
</table>

## 🚀 Installation

1. Install [**Tampermonkey**](https://www.tampermonkey.net/) in your desktop browser. Some browsers also need **Developer mode** or **Allow User Scripts** turned on for extensions.
2. Click [**Install 9N Discord**](https://raw.githubusercontent.com/adler9n/9N-Discord/main/9n-discord.user.js), then confirm in Tampermonkey.
3. Open [**Discord Web**](https://discord.com/app) and refresh. Click the green bubble in the bottom corner.

<details>
<summary><b>Manual installation</b></summary>
<br>

Copy the contents of [`9n-discord.user.js`](9n-discord.user.js), create a new script in the Tampermonkey dashboard, paste, and save.

</details>

## 🧭 Usage

```mermaid
flowchart LR
    A([Open the bubble]) --> B[Choose target]
    B --> C[Set filters]
    C --> D[Delete messages]
    D --> E{Check preview}
    E -- Confirm --> F([Deleting])
    E -- Cancel --> B
```

Press **Stop** at any time. Messages already deleted cannot be restored.

## 🚑 Hacked account recovery

> [!IMPORTANT]
> **Secure the account first:** change your password, turn on two-factor authentication, remove unknown Authorized Apps and Devices, and scan your computer for malware.

Open **Hacked account cleanup**, then choose what fits:

| Situation | What to set |
|---|---|
| Recent hack | Keep the default look-back of 72 hours. |
| Old hack | Set **From date** and **To date**. |
| You know the spam text | Paste a distinctive part of it. |
| You don't remember it | Leave it empty. Messages with links, files or `@everyone` repeated in 3+ chats are found. |
| Closed DMs | Add `messages/index.json` from your data package. |

## ⚠️ Limitations

- **Call history cannot be deleted.** Discord marks call entries as non-deletable system messages.
- Very large date ranges may be cut off. Run shorter ranges to check the rest.
- Discord updates can break the script at any time.

## 🔐 Safety

- Your **authorization token is as sensitive as your password**. Never share it, and never post it in an issue or screenshot.
- Read the source before installing, and install only from this repository.
- Streamer mode is a helper, not a guarantee. Check screenshots before sharing.

## 🇬🇧 English

<div align="center">
<img src="assets/english.svg" alt="9N Discord quick guide in English" width="100%">
</div>

## 🇮🇷 فارسی

<div align="center">
<img src="assets/persian.svg" alt="راهنمای فارسی 9N Discord" width="100%">
</div>

<details>
<summary><b>نسخهٔ متنی</b></summary>
<br>

<div dir="rtl">

**9N Discord** یه اسکریپت برای مدیریت و حذف گروهی پیام‌های خودت توی دیسکورد وبه.

۱. افزونهٔ Tampermonkey رو نصب کن.
۲. روی دکمهٔ نصب بالای صفحه بزن و تأیید کن.
۳. دیسکورد وب رو رفرش کن و روی حباب سبز گوشهٔ صفحه بزن.

**اگه اکانتت هک شده:** اول رمز رو عوض کن و تأیید دومرحله‌ای رو فعال کن، بعد از بخش Hacked account cleanup استفاده کن.

**توجه:** حذف پیام‌ها برگشت‌پذیر نیست و استفاده از این ابزار ممکنه باعث بن شدن اکانت بشه.

</div>

</details>

## 🇩🇪 Deutsch

<div align="center">
<img src="assets/deutsch.svg" alt="9N Discord Kurzanleitung auf Deutsch" width="100%">
</div>

<details>
<summary><b>Textversion</b></summary>
<br>

**9N Discord** ist ein Userscript, mit dem du deine eigenen Nachrichten in Discord Web verwalten und gesammelt löschen kannst.

### Schnellstart

1. Installiere die Erweiterung [Tampermonkey](https://www.tampermonkey.net/).
2. Klicke oben auf **Install Now** und bestätige die Installation.
3. Lade Discord Web neu und klicke auf die grüne Blase unten in der Ecke.

### Wenn dein Konto gehackt wurde

Ändere zuerst dein Passwort und aktiviere die Zwei-Faktor-Authentifizierung. Entferne unbekannte autorisierte Apps und Geräte und prüfe deinen Computer auf Schadsoftware. Nutze danach den Bereich **Hacked account cleanup**.

> [!CAUTION]
> Gelöschte Nachrichten lassen sich **nicht wiederherstellen**. Die Automatisierung eines Benutzerkontos verstößt gegen die Nutzungsbedingungen von Discord und **kann zur Sperrung deines Kontos führen**. Die Nutzung erfolgt auf eigenes Risiko.

</details>

## 🤝 Contributing

Ideas and bug reports are welcome in [**Issues**](https://github.com/adler9n/9N-Discord/issues). Include your browser, the steps, and the log with private data removed.

## 🙏 Credits

This project is not affiliated with or endorsed by Discord. Distributed under the [MIT License](LICENSE).

---

<div align="center">

**If 9N Discord helped you, leave a ⭐**

Made with 💚 by [adler9n](https://github.com/adler9n)

</div>
