const { Telegraf, session, Scenes } = require("telegraf");
const { Stage } = Scenes;

const config = require("./src/config");

const { getMainMenu } = require("./src/keyboards");
const { createOrderWizard } = require("./src/scenes/order");
const { setupFaqHandlers } = require("./src/handlers/faq");

const bot = new Telegraf(config.BOT_TOKEN);

const orderWizard = createOrderWizard(bot, config.ADMIN_ID);
const stage = new Stage([orderWizard]);

bot.use(session());
bot.use(stage.middleware());

bot.start((ctx) => {
    ctx.reply("Главное меню. Выбери действие:", getMainMenu());
});

bot.action("start_order", async (ctx) => {
    await ctx.answerCbQuery();
    await ctx.scene.enter("ORDER_WIZARD");
});

setupFaqHandlers(bot);

bot.launch({ dropPendingUpdates: true }).then(() =>
    console.log("✅ Бот полностью собран и запущен без старых ошибок!"),
);

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
