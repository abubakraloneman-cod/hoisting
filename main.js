require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');
const http = require('http');

// Render server
http.createServer((req, res) => {
    res.writeHead(200);
    res.end("Bot is running!");
}).listen(process.env.PORT || 3000);

const token = process.env.token;
const bot = new TelegramBot(token, { polling: true });

console.log("Bot ishga tushdi 🚀");

const BOT_USERNAME = "MyFirsssssstttttBot"; // @ belgisisiz yoziladi

// ====== START ======
bot.onText(/\/start/, async (msg) => {
    await bot.sendMessage(
        msg.chat.id,
        `Salom ${msg.from.first_name} 👋\nBotni guruhga qo‘shish uchun tugmani bosing 👇`,
        {
            reply_markup: {
                inline_keyboard: [
                    [
                        {
                            text: "➕ GURUHGA QO‘SHISH",
                            url: `https://t.me/${BOT_USERNAME}?startgroup=true`
                        }
                    ]
                ]
            }
        }
    );
});


// ====== GURUHGA QO‘SHILGANDA ======
bot.on("new_chat_members", async (msg) => {

    const chatId = msg.chat.id;

    for (const user of msg.new_chat_members) {

        // Agar bot qo‘shilgan bo‘lsa
        if (user.username === BOT_USERNAME) {

            await bot.sendMessage(chatId, "Bot muvaffaqiyatli qo‘shildi ✅");

            // Admin tekshirish
            const admins = await bot.getChatAdministrators(chatId);
            const isAdmin = admins.some(admin => admin.user.username === BOT_USERNAME);

            if (!isAdmin) {
                await bot.sendMessage(chatId, "⚠️ Iltimos, botni admin qiling!");
            }

        // } else {
        //     // Oddiy foydalanuvchi qo‘shilsa
        //     await bot.sendMessage(
        //         chatId,
        //         `Xush kelibsiz ${user.first_name} 🎉`
        //     );
        }

        // Servis xabarni o‘chirish
        try {
            await bot.deleteMessage(chatId, msg.message_id);
        } catch (e) {}
    }
});


// ====== A'ZO CHIQQANDA ======
bot.on("left_chat_member", async (msg) => {
    try {
        await bot.deleteMessage(msg.chat.id, msg.message_id);
    } catch (e) {}
});


// ====== ANTI-REKLAMA (oddiy) ======
bot.on("message", async (msg) => {

    if (!msg.text) return;

    if (msg.text.includes("http") || msg.text.includes("t.me")) {

        try {
            await bot.deleteMessage(msg.chat.id, msg.message_id);
        } catch (e) {}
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

bot.on('members_addednew_chat_members', async (msg) => {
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