import fs from "fs";
import path from "path";

// Load .env.local manually
const envPath = path.resolve(process.cwd(), ".env.local");
let botToken = process.env.TELEGRAM_BOT_TOKEN;
let chatId = process.env.TELEGRAM_CHAT_ID;

if (fs.existsSync(envPath)) {
  const content = fs.readFileSync(envPath, "utf-8");
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (trimmed.startsWith("TELEGRAM_BOT_TOKEN=")) {
      botToken = trimmed.replace("TELEGRAM_BOT_TOKEN=", "").trim();
    }
    if (trimmed.startsWith("TELEGRAM_CHAT_ID=")) {
      chatId = trimmed.replace("TELEGRAM_CHAT_ID=", "").trim();
    }
  }
}

if (!botToken || !chatId) {
  console.log("❌ TELEGRAM_BOT_TOKEN atau TELEGRAM_CHAT_ID belum ada di .env.local.");
  console.log("Silakan masukkan ke .env.local:\nTELEGRAM_BOT_TOKEN=...\nTELEGRAM_CHAT_ID=...");
  process.exit(1);
}

const testMessage = `🚀 <b>Tes Notifikasi Telegram FORVALA Berhasil!</b>\n\nBot Anda sudah terhubung dengan website forvala.me.\nSetiap pengunjung yang mengirim pesan di Live Chat akan otomatis masuk ke sini.\n\n⏰ <i>${new Date().toLocaleString("id-ID", { timeZone: "Asia/Jakarta" })} WIB</i>`;

try {
  console.log("Mengirim pesan tes ke Telegram...");
  const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text: testMessage,
      parse_mode: "HTML",
    }),
  });

  const data = await res.json();
  if (data.ok) {
    console.log("✅ SUKSES! Pesan tes berhasil diterima di Telegram Anda.");
  } else {
    console.error("❌ Gagal:", data);
  }
} catch (err) {
  console.error("❌ Error koneksi:", err);
}
