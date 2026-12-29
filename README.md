# 9N Discord

### Take control of your Discord messages.

A powerful and customizable Discord userscript designed for bulk message deletion, advanced message filtering, and cleaning up spam after a compromised account.

Built for users who want more control over their Discord message history.

---

## ✨ Features

### 🗑️ Bulk Message Deletion
- Delete multiple messages automatically.
- Target messages by author.
- Clean up server channels and direct messages.
- Select specific message ID ranges.
- Preview messages before deletion.
- Stop the deletion process at any time.

### 🔎 Advanced Filtering
- Filter messages by text content.
- Regular expression support.
- Find messages containing links.
- Find messages containing attachments.
- Choose whether pinned messages should be included.
- Filter messages by date and message ID.

### 🛡️ Spam & Account Cleanup
- Scan recent messages for suspicious spam.
- Detect repeated spam messages.
- Search through direct messages and servers.
- Support for cleaning up messages after an account compromise.
- Optional Discord data archive import.

### ⚙️ Advanced Controls
- Adjustable search delay.
- Adjustable deletion delay.
- Automatic rate-limit handling.
- Retry failed deletion requests.
- Live activity logs.
- Real-time progress tracking.

### 🎨 Modern User Interface
- Dark emerald glass interface.
- Draggable and resizable window.
- Floating quick-access button.
- Streamer mode for hiding sensitive information.
- Auto-scroll logs.
- Responsive layout.

---

## 📸 Preview

<!-- Add your screenshots here -->

| Main Interface | Advanced Settings |
|:---:|:---:|
| Add screenshot here | Add screenshot here |

| Message Filters | Cleanup Logs |
|:---:|:---:|
| Add screenshot here | Add screenshot here |

---

## 🚀 Installation

### Requirements

- A desktop browser compatible with Discord Web.
- A userscript manager such as Tampermonkey.
- Access to your Discord account.

### Setup

1. Install [Tampermonkey](https://www.tampermonkey.net/).
2. Open the Tampermonkey dashboard.
3. Create a new userscript.
4. Copy the contents of `9N Discord 1.0.0.js`.
5. Paste the script into the editor.
6. Save the script.
7. Open [Discord Web](https://discord.com/app).
8. Open a channel or direct message.
9. Click the floating 9N button.

You're ready to go!

---

## 📖 How to Use

### 1. Select Your Target

Open the Target section and configure:

- Author ID
- Server ID
- Channel ID

Use the built-in buttons to automatically detect your current account and channel information.

### 2. Configure Filters

Customize which messages should be selected:

- Message content
- Regular expressions
- Links
- Attachments
- Pinned messages

### 3. Define a Message Range

Specify the messages you want to target using:

- Message IDs
- Start and end dates
- Interactive message selection

### 4. Start Cleanup

Click **Delete messages** to begin.

Review the confirmation preview before allowing the deletion process to continue.

You can monitor the operation through the live log and progress indicator.

### 5. Stop Whenever You Want

Use the Stop button to interrupt an ongoing operation.

---

## 🔐 Security & Privacy

9N Discord is provided as a userscript that runs in your browser while using Discord Web.

**Important security considerations:**

- Your Discord authorization token is sensitive account information.
- Never share your token with anyone.
- Never upload your token or account credentials to GitHub.
- Review the source code before installing or running the script.
- Only use the tool with accounts and messages you are authorized to manage.

The script accesses Discord's authenticated browser session to perform its operations. Do not treat this as an officially supported Discord integration.

---

## ⚠️ Important Notes

- This project is not affiliated with or endorsed by Discord.
- Deletion is potentially irreversible.
- Discord API rate limits may affect operation speed.
- Some messages may not be eligible for deletion.
- Discord interface or API changes may affect compatibility.
- Use this project responsibly and comply with Discord's applicable terms and policies.

Always review the confirmation preview before proceeding.

---

## 🧩 Compatibility

| Component | Support |
|---|---|
| Discord Web | Supported target |
| Tampermonkey | Userscript manager |
| Desktop browsers | Intended environment |
| Mobile browsers | Not guaranteed |
| Discord Desktop App | Not supported |

---

## 🤝 Contributing

Contributions, suggestions, and bug reports are welcome!

1. Fork this repository.
2. Create a feature branch.
3. Make your changes.
4. Submit a Pull Request.

For bugs and feature requests, open an Issue.

---

## 📜 License

Distributed under the MIT License.

See [LICENSE](LICENSE) for more information.

---

## 👨‍💻 Author

**adler9n**

GitHub: [@adler9n](https://github.com/adler9n)

---

<p align="center">
  <b>9N Discord</b><br>
  Take control. Clean smarter.
  <br><br>
  Made with ❤️ for the Discord community.
</p>
