class ChatWidget {
  constructor(chatUrl) {
    this.chatUrl = chatUrl;
    this.createWidget();
  }

  createWidget() {
    // Create floating button
    const button = document.createElement('div');
    button.className = 'chat-widget-button';
    button.innerHTML = '💬';

    // Create chat window
    const chatWindow = document.createElement('div');
    chatWindow.className = 'chat-widget-window';

    // Add close button
    const closeBtn = document.createElement('button');
    closeBtn.className = 'chat-widget-close';
    closeBtn.innerHTML = '×';
    chatWindow.appendChild(closeBtn);

    // Create iframe for chat (e.g. n8n chatbot)
    const iframe = document.createElement('iframe');
    iframe.className = 'chat-widget-iframe';
    iframe.src = this.chatUrl;
    chatWindow.appendChild(iframe);

    // Append both elements to document
    document.body.appendChild(button);
    document.body.appendChild(chatWindow);

    // Toggle chat window
    button.addEventListener('click', () => {
      const isVisible = chatWindow.style.display === 'flex';
      chatWindow.style.display = isVisible ? 'none' : 'flex';
    });

    // Close chat window
    closeBtn.addEventListener('click', () => {
      chatWindow.style.display = 'none';
    });
  }
}

// To use in your HTML:
// new ChatWidget("https://your-n8n-chat-url.com");