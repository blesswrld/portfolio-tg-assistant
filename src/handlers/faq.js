const {
    getFaqMenu,
    getBackToFaqMenu,
    getMainMenu,
    getLinksMenu,
} = require("../keyboards");

const setupFaqHandlers = (bot) => {
    bot.action("faq", async (ctx) => {
        await ctx.answerCbQuery();
        await ctx.editMessageText(
            "Выбери интересующий тебя вопрос:",
            getFaqMenu(),
        );
    });

    bot.action("faq_tech", async (ctx) => {
        await ctx.answerCbQuery();
        await ctx.editMessageText(
            "Я специализируюсь на Frontend-разработке.\n\nМой основной стек: React, Next.js, JavaScript, а также создание современных UI-интерфейсов.",
            getBackToFaqMenu(),
        );
    });

    bot.action("faq_price", async (ctx) => {
        await ctx.answerCbQuery();
        await ctx.editMessageText(
            "Стоимость каждого проекта рассчитывается индивидуально. Она зависит от количества экранов, сложности логики и наличия готового макета.\n\nОставь заявку через главное меню, и мы обсудим детали!",
            getBackToFaqMenu(),
        );
    });

    bot.action("faq_design", async (ctx) => {
        await ctx.answerCbQuery();
        await ctx.editMessageText(
            "Да, конечно! Я могу сделать только UI-дизайн (в Figma) без последующей верстки, либо наоборот — только сверстать проект по твоему готовому макету.",
            getBackToFaqMenu(),
        );
    });

    bot.action("my_links", async (ctx) => {
        await ctx.answerCbQuery();
        await ctx.editMessageText(
            "Где можно посмотреть мой код, проекты и отзывы:",
            getLinksMenu(),
        );
    });

    bot.action("back_to_main", async (ctx) => {
        await ctx.answerCbQuery();
        await ctx.editMessageText(
            "Главное меню. Выбери действие:",
            getMainMenu(),
        );
    });
};

module.exports = { setupFaqHandlers };
