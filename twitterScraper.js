import puppeteer from "puppeteer";

export async function fetchTweets(username, count = 5) {
  const browser = await puppeteer.launch({
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  });

  const page = await browser.newPage();

  await page.goto(`https://nitter.net/${username}`, {
    waitUntil: "domcontentloaded",
    timeout: 30000
  });

  // DO NOT wait for article
  await page.waitForSelector("body");

  const tweets = await page.$$eval(
    ".tweet-content",
    (elements, max) =>
      elements.slice(0, max).map(el => el.innerText.trim()),
    count
  );

  await browser.close();

  return tweets;
}
