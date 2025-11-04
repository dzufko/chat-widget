# 💬 Chat Widget for Websites

A lightweight, customizable **floating chat widget** for any website — built with **vanilla JavaScript** and **CSS**, no dependencies required.  
Easily connect your **n8n**, **ChatGPT**, or any **web-based chatbot** via an iframe URL.

---

## 🚀 Features

- 🟢 Floating chat bubble that stays fixed on your site  
- 💬 Opens a modern chat window with an embedded iframe  
- ❌ Close or toggle chat visibility  
- ⚡ Plug-and-play — just include 2 files  
- 🎨 Simple, minimal, and easily customizable with CSS  

---

## 📂 Project Structure

```
/chat-widget
│
├── src/chatWidget.js     # JavaScript class for the widget
├── css/chatWidget.css    # Styles for the button and chat window
└── index.html        # Example usage
```

---

## 🧠 How It Works

The widget dynamically adds:
- A **floating circle button** (`💬`)
- A **chat window** containing an `<iframe>` that loads your chatbot (like n8n)

You can toggle visibility by clicking the button.

---

## 🛠️ Installation

1. **Copy** the two files into your project:
   - `chatWidget.js`
   - `chatWidget.css`

2. **Include them** in your HTML:

```html
<link rel="stylesheet" href="chatWidget.css">
<script src="chatWidget.js"></script>
```

3. **Initialize** the widget:

```html
<script>
  new ChatWidget("https://your-n8n-chat-url.com");
</script>
```

That’s it! The floating chat bubble will appear at the bottom-right of your page.

---

## 💡 Example `index.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Chat Widget Demo</title>
  <link rel="stylesheet" href="chatWidget.css">
</head>
<body>
  <h1>Welcome to My Website</h1>
  <p>Click the chat bubble to start chatting!</p>

  <script src="chatWidget.js"></script>
  <script>
    new ChatWidget("https://your-n8n-chat-url.com");
  </script>
</body>
</html>
```

---

## 🎨 Customization

You can easily modify the styles in `chatWidget.css`:

- Change position (e.g., move to left side)
- Adjust size, colors, shadows, or animations
- Replace 💬 with your own SVG or logo

Example (change button color):

```css
.chat-widget-button {
  background-color: #ff4b4b;
}
```

---

## 🔐 Security Note

If embedding a chat via iframe, make sure your chat service supports:
- HTTPS (secure embedding)
- Appropriate CORS or embed permissions

---

## 📜 License

MIT License — free to use, modify, and share.

---

## 🧩 Future Improvements (Ideas)

- [ ] Local storage to remember chat open state  
- [ ] Smooth open/close animations  
- [ ] Custom icons or avatars  
- [ ] Dark mode styling  
