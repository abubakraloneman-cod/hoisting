const TelegramBot = require('node-telegram-bot-api'); // BU QATOR SHART!
const http = require('http');

// Render uchun kichik server
http.createServer((req, res) => res.end('Bot is running!')).listen(process.env.PORT || 3000);

// Yangi tokeningiz
const token = "8028810557:AAGog200RlmCyi6yYQFEKuoZFMQlYh26oGw";
const bot = new TelegramBot(token, {polling: true});

// Xabarlarga javob berish va klaviatura
bot.on("message", (msg) => {
    if (msg.text) { // Faqat matnli xabarlarga javob berish uchun
        bot.sendMessage(msg.chat.id, "salom " + msg.from.first_name + " nima gap", {
            reply_markup: {
                keyboard: [
                    ["yaxshi", "yomon"],
                    ["salom", "nima gap?", "qalesan"]
                ],
                resize_keyboard: true,
                one_time_keyboard: true
            }
        });
    }
});

// Yangi a'zo qo'shilganda servis xabarini o'chirish
bot.on('new_chat_members', async (msg) => {
    try {
        await bot.deleteMessage(msg.chat.id, msg.message_id);
    } catch (e) {
        console.error("Xatolik: Xabarni o'chirib bo'lmadi (Admin emas yoki Supergroup emas)");
    }
});

// A'zo chiqqanda servis xabarini o'chirish
bot.on('left_chat_member', async (msg) => {
    try {
        await bot.deleteMessage(msg.chat.id, msg.message_id);
    } catch (e) {
        console.error("Xatolik: O'chirib bo'lmadi");
    }
});
