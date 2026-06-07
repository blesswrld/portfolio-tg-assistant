require("dotenv").config();

if (!process.env.BOT_TOKEN) {
    throw new Error("КРИТИЧЕСКАЯ ОШИБКА: Отсутствует BOT_TOKEN в файле .env");
}
if (!process.env.ADMIN_ID) {
    throw new Error("КРИТИЧЕСКАЯ ОШИБКА: Отсутствует ADMIN_ID в файле .env");
}

module.exports = {
    BOT_TOKEN: process.env.BOT_TOKEN,
    ADMIN_ID: process.env.ADMIN_ID,
};
