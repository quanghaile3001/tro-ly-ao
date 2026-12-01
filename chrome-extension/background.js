// Bấm biểu tượng tiện ích trên thanh công cụ -> mở/đóng khung chat ở tab hiện tại
chrome.action.onClicked.addListener(tab => {
  if (tab.id) chrome.tabs.sendMessage(tab.id, { type: "toggle" }).catch(() => {});
});

// Gọi AI Claude từ nền (tránh bị trang web chặn)
chrome.runtime.onMessage.addListener((msg, sender, reply) => {
  if (msg.type !== "ai") return;
  fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": msg.apiKey,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true"
    },
    body: JSON.stringify(msg.body)
  })
    .then(async r => {
      const data = await r.json();
      if (!r.ok) reply({ error: data?.error?.message || String(r.status) });
      else reply({ text: data.content.filter(b => b.type === "text").map(b => b.text).join("\n") });
    })
    .catch(e => reply({ error: e.message }));
  return true; // trả lời bất đồng bộ
});
