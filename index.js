const http = require('http');
const TOKEN = '8438966682:AAFdVO-0ZwxG77C2HTeLs-VIVd8Peft_-2A';

http.createServer(async (req, res) => {
  if (req.method === 'POST') {
    let body = '';
    req.on('data', chunk => { body += chunk.toString(); });
    req.on('end', async () => {
      try {
        const update = JSON.parse(body);
        if (update.message && update.message.text === '/start') {
          const chatId = update.message.chat.id;
          const welcomeMsg = "👋 *Welcome to Pillar Digital Bank!*\nSecure, simple, and smart banking starts now.";
          
          await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ chat_id: chatId, text: welcomeMsg, parse_mode: 'Markdown' })
          });
        }
      } catch (e) { console.error("Error:", e); }
    });
  }
  res.writeHead(200);
  res.end('Bot is Running');
}).listen(process.env.PORT || 10000);
