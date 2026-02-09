import { Telegraf } from "telegraf";
import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config();

// -----------------
// Supabase setup
// -----------------
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

// -----------------
// Telegram bot setup
// -----------------
const bot = new Telegraf(process.env.BOT_TOKEN);

// -----------------
// Helper: fetch random responses
// -----------------
async function fetchResponses(intent, max = 5) {
  const { data, error } = await supabase
    .from("responses")
    .select("content")
    .eq("intent", intent);

  if (error) {
    console.error(error);
    return [];
  }

  if (!data?.length) return [];

  return data.sort(() => 0.5 - Math.random()).slice(0, max);
}

// -----------------
// Send replies helper
// -----------------
async function sendReplies(ctx, intent, max = 5) {
  const responses = await fetchResponses(intent, max);
  if (!responses.length) return ctx.reply("No responses found.");

  for (const r of responses) {
    await ctx.reply(r.content);
    await new Promise((res) => setTimeout(res, 1200));
  }
}

// -----------------
// START → SHOW BUTTONS
// -----------------
bot.start((ctx) => {
  ctx.reply("🤖 Welcome! Choose what you want 👇", {
    reply_markup: {
      keyboard: [
        [{ text: "👋 Greeting" }, { text: "💰 Crypto" }],
        [{ text: "📢 Announcement" }, { text: "🧠 Informative" }],
        [{ text: "🔥 Motivation" }, { text: "🎯 Engagement" }],
        [{ text: "📚 Educational" }, { text: "🤝 Community" }],
        [{ text: "🆘 Support" }, { text: "📝 Feedback" }],
        [{ text: "🚀 Onboarding" }, { text: "⏰ Reminders" }],
        [{ text: "⚡ Hype" }],
      ],
      resize_keyboard: true,
      one_time_keyboard: false,
    },
  });
});

// -----------------
// BUTTON LISTENERS
// -----------------
bot.hears("👋 Greeting", (ctx) => sendReplies(ctx, "greeting", 5));
bot.hears("💰 Crypto", (ctx) => sendReplies(ctx, "crypto", 5));
bot.hears("📢 Announcement", (ctx) => sendReplies(ctx, "announcement", 5));
bot.hears("🧠 Informative", (ctx) => sendReplies(ctx, "informative", 5));
bot.hears("🔥 Motivation", (ctx) => sendReplies(ctx, "motivation", 5));
bot.hears("🎯 Engagement", (ctx) => sendReplies(ctx, "engagement", 5));
bot.hears("📚 Educational", (ctx) => sendReplies(ctx, "educational", 5));
bot.hears("🤝 Community", (ctx) => sendReplies(ctx, "community", 5));
bot.hears("🆘 Support", (ctx) => sendReplies(ctx, "support", 5));
bot.hears("📝 Feedback", (ctx) => sendReplies(ctx, "feedback", 5));
bot.hears("🚀 Onboarding", (ctx) => sendReplies(ctx, "onboarding", 5));
bot.hears("⏰ Reminders", (ctx) => sendReplies(ctx, "reminders", 5));
bot.hears("⚡ Hype", (ctx) => sendReplies(ctx, "hype", 5));

// -----------------
// COMMAND FALLBACKS
// -----------------
bot.command("greeting", (ctx) => sendReplies(ctx, "greeting", 5));
bot.command("crypto", (ctx) => sendReplies(ctx, "crypto", 5));
bot.command("announcement", (ctx) => sendReplies(ctx, "announcement", 5));
bot.command("informative", (ctx) => sendReplies(ctx, "informative", 5));
bot.command("motivation", (ctx) => sendReplies(ctx, "motivation", 5));
bot.command("engagement", (ctx) => sendReplies(ctx, "engagement", 5));
bot.command("educational", (ctx) => sendReplies(ctx, "educational", 5));
bot.command("community", (ctx) => sendReplies(ctx, "community", 5));
bot.command("support", (ctx) => sendReplies(ctx, "support", 5));
bot.command("feedback", (ctx) => sendReplies(ctx, "feedback", 5));
bot.command("onboarding", (ctx) => sendReplies(ctx, "onboarding", 5));
bot.command("reminders", (ctx) => sendReplies(ctx, "reminders", 5));
bot.command("hype", (ctx) => sendReplies(ctx, "hype", 5));

// -----------------
// TEXT FALLBACK
// -----------------
bot.on("text", (ctx) => sendReplies(ctx, "default", 3));

// -----------------
// Launch bot
// -----------------
bot.launch();
console.log("🤖 Zealy Bot running...");
