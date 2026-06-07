const { Scenes } = require("telegraf");
const { WizardScene } = Scenes;
const { cancelKeyboard, removeKeyboard } = require("../keyboards");

const createOrderWizard = (bot, adminId) => {
    return new WizardScene(
        "ORDER_WIZARD",

        (ctx) => {
            ctx.reply(
                "Привет! Опиши задачу. Что нужно сделать?",
                cancelKeyboard,
            );
            ctx.wizard.state.orderData = {};
            return ctx.wizard.next();
        },

        (ctx) => {
            if (!ctx.message || !ctx.message.text) return;
            if (ctx.message.text === "❌ Отменить") {
                ctx.reply("Заполнение отменено 🙅‍♂️.", removeKeyboard);
                return ctx.scene.leave();
            }
            ctx.wizard.state.orderData.task = ctx.message.text;
            ctx.reply(
                "Какой ориентировочный дедлайн (в днях)?",
                cancelKeyboard,
            );
            return ctx.wizard.next();
        },

        async (ctx) => {
            if (!ctx.message || !ctx.message.text) return;
            if (ctx.message.text === "❌ Отменить") {
                ctx.reply("Заполнение отменено 🙅‍♂️", removeKeyboard);
                return ctx.scene.leave();
            }

            ctx.wizard.state.orderData.deadline = ctx.message.text;
            const { task, deadline } = ctx.wizard.state.orderData;
            const clientUsername = ctx.from.username
                ? `@${ctx.from.username}`
                : "Скрыт";

            await ctx.reply("✅ Заявка успешно сформирована!", removeKeyboard);

            const adminMessage = `🚨 НОВЫЙ ЛИД!\n\n👤 От: ${clientUsername}\n🛠 Задача: ${task}\n⏱ Срок: ${deadline} дней.`;

            try {
                await bot.telegram.sendMessage(adminId, adminMessage);
            } catch (error) {
                console.error("Ошибка отправки админу:", error);
            }
            return ctx.scene.leave();
        },
    );
};

module.exports = { createOrderWizard };
