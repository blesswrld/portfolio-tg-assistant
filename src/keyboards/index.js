const { Markup } = require("telegraf");

const cancelKeyboard = Markup.keyboard(["❌ Отменить"]).resize();
const removeKeyboard = Markup.removeKeyboard();

const getMainMenu = () =>
    Markup.inlineKeyboard([
        [Markup.button.callback("📝 Оставить заявку на проект", "start_order")],
        [Markup.button.callback("❓ Частые вопросы", "faq")],
        [Markup.button.callback("🔗 Мои проекты и ссылки", "my_links")],
    ]);

const getFaqMenu = () =>
    Markup.inlineKeyboard([
        [Markup.button.callback("💻 Стек технологий", "faq_tech")],
        [Markup.button.callback("💰 Как формируется цена?", "faq_price")],
        [
            Markup.button.callback(
                "🎨 Можно заказать только дизайн?",
                "faq_design",
            ),
        ],
        [Markup.button.callback("🔙 Назад в меню", "back_to_main")],
    ]);

const getLinksMenu = () =>
    Markup.inlineKeyboard([
        [Markup.button.url("🌐 Сайт-портфолио", "https://gelgaevdev.ru")],
        [
            Markup.button.url(
                "🐙 Профиль GitHub",
                "https://github.com/blesswrld",
            ),
        ],
        [
            Markup.button.url(
                "💼 Отзывы на Kwork",
                "https://kwork.ru/user/tameerlan",
            ),
        ],
        [Markup.button.callback("🔙 Назад в меню", "back_to_main")],
    ]);

const getBackToFaqMenu = () =>
    Markup.inlineKeyboard([
        [Markup.button.callback("🔙 К списку вопросов", "faq")],
    ]);

module.exports = {
    cancelKeyboard,
    removeKeyboard,
    getMainMenu,
    getFaqMenu,
    getLinksMenu,
    getBackToFaqMenu,
};
