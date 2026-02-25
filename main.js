const TelegramBot = require('node-telegram-bot-api');

const token= "8028810557:AAHkQDILtRjATREC4AJZuyM0iJI31b71fiU"

const bot = new TelegramBot(token, {polling: true});


bot.on ("message",(msg)=>{
bot.sendMessage(msg.chat.id, "salom " + msg.from.first_name + " nima gap",{
    reply_markup:{
        keyboard:[
            ["yaxshi", "yomon"],
            ["salom","nima gap?","qalesan"]
        ],
        resize_keyboard: true,
        one_time_keyboard:true
    }
});
    

})

// const TelegramBot = require('node-telegram-bot-api');

// MANA SHU YERGA TOKENINGIZNI YOZASIZ

// const token ="8028810557:AAHkQDILtRjATREC4AJZuyM0iJI31b71fiU"
// const bot = new TelegramBot(token, {polling: true});

// Yangi a'zo qo'shilganda o'chirish
bot.on('new_chat_members', async (msg) => {
    try {
        await bot.deleteMessage(msg.chat.id, msg.message_id);
    } catch (e) {
        console.error("Xatolik: Admin emassiz");
    }
});

// A'zo chiqqanda o'chirish
bot.on('left_chat_member', async (msg) => {
    try {
        await bot.deleteMessage(msg.chat.id, msg.message_id);
    } catch (e) {
        console.error("Xatolik: O'chirib bo'lmadi");
    }
});
