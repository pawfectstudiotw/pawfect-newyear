export const live = true;
export const year = 2027,
  line = "@187glqwo",
  fallback = "https://lin.ee/UfUQMar";
export const methods = [
  [
    "使用既有手繪插畫",
    "曾委託 Pawfect 繪製毛孩插畫的顧客，可沿用原有插畫圖檔，享有專屬優惠價格。",
  ],
  [
    "委託全新手繪插畫",
    "由插畫師親手繪製專屬於您的插畫，圖檔將無限期保留，除了製作成新春限定商品，未來隨時也都能加購製作成客製化產品。",
  ],
  [
    "使用毛孩照片製作",
    "將您提供的毛孩照片進行去背、細節修整及版面合成，不包含插畫繪製服務。",
  ],
];
export const variants = [
  "單隻款 · 羊年大吉",
  "雙隻款 · 羊羊得億",
  "三隻款 · 三羊開泰",
];
const photos = import.meta.glob<string>("./photos/*/*.{png,jpg,jpeg,webp}", {
  eager: true, query: "?url", import: "default"
});
function productPhoto(name: string) {
  return Object.entries(photos).find(([path]) =>
    path.startsWith(`./photos/${year}/${name}.`)
  )?.[1] ?? "";
}
export const banner = productPhoto("banner");
export const showcase = productPhoto("showcase");
const emailTiming = "電子圖檔於年前以 Email 寄出，全新插畫委託另與客服確認交期。";
export const emailDelivery = emailTiming + "台灣訂單請確認綠界付款時填寫的 Email 正確，海外訂單請與客服確認收件信箱。";
export const petLimit = "超過 3 隻毛孩請分開選購。\n例如 5 隻毛孩可選三隻款和雙隻款各 1 份，並在備註寫明每款的毛孩名字。\n2隻毛孩若想分開製作，也可選單隻款 2 組。";
export const overseas = "海外訂單僅接受 PayPal 付款，另收 7% 手續費。實體商品透過中華郵政國際寄送，國際運費及稅金依實際金額收取，不適用台灣免運優惠。";
export const goods = [
  {
    name: "紅包袋",
    size: "17.8 × 9 cm",
    description: "選用 120 磅美術紙，逐一手工裁切、折製，讓每一份新年祝福都更有溫度。",
    spec: "6 入／組・同組相同設計",
    unit: "組",
    codes: "ABC",
    keys: ["envelope", "photoEnvelope"],
    prices: [
      [390, 450, 510],
      [540, 600, 660],
    ],
    images: ["single", "double", "triple"].map(size => productPhoto("envelope-" + size)),
    back: productPhoto("envelope-back"),
  },
  {
    name: "斗方春聯",
    size: "14 × 14 cm",
    description: "選用厚磅晶漾紙，表面有華麗亮澤感",
    spec: "2 入／組・同組相同設計",
    unit: "組",
    codes: "DEF",
    keys: ["square", "photoSquare"],
    prices: [
      [120, 130, 140],
      [250, 300, 350],
    ],
    images: ["single", "double", "triple"].map(size => productPhoto("square-" + size)),
  },
  {
    name: "電子圖檔",
    description: emailTiming + "\n圓形大頭貼若不需要中文字可告知移除。\n電子圖檔僅供個人收藏、社群分享，嚴禁商用或自行翻印。",
    spec: "手機桌布＋圓形大頭貼",
    unit: "份",
    codes: "GHI",
    keys: ["digital", "digital"],
    prices: [
      [150, 175, 200],
      [250, 275, 300],
    ],
    images: ["single", "double", "triple"].map(size => productPhoto("digital-" + size)),
  },
];
export const fees = "目前金額尚未包含插畫繪製費用，實際金額將由客服確認。";
export const freeShippingThreshold = 2000;
export const deliveryInfo = "未滿額時，綠界付款頁會依您選擇的配送方式顯示運費。";
export const reminders = [
  "傳送訂購需求至LINE後，不代表正式下單成功，請等待客服確認商品內容、圖檔、交期及付款資訊。",
  "寵物照片請一併傳到LINE給我們唷",
  "台灣訂單確認後由客服提供綠界連結填寫配送資訊、進行付款",
];
export const leadTime = "全新手繪插畫委託需先與客服確認交期，插畫師會依排單狀況告知預計完成時間。若年前名額已滿，能接受年後收貨的顧客仍可委託繪製。";
export const photoGuide = "請透過官方 LINE 提供毛孩的正面照片，並確認五官清晰、頭部完整。";
export const cancellation = "付款後即安排製作，無法取消，能接受再下單唷！";

export const portraits = [
  { part: "頭部", price: 1600 },
  { part: "半身", price: 2100 },
  { part: "全身", price: 2500 },
];
