import { useRef, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ZoomIn,
  ShoppingBag,
  ArrowRight,
  Image as Picture,
  Mail,
  Diamond,
  Smartphone,
  Check,
  Copy,
  Plus,
  Minus,
  ChevronDown,
} from "lucide-react";
import "@fontsource/noto-sans-tc/400.css";
import "@fontsource/noto-sans-tc/500.css";
import "@fontsource/noto-sans-tc/700.css";
import "@fontsource/noto-sans-tc/900.css";
import "./style.css";
import {
  year,
  banner,
  line,
  fallback,
  methods,
  fees,
  portraits,
  freeShippingThreshold, deliveryInfo,
  reminder,
  emailDelivery, petLimit, overseas, leadTime, photoGuide, cancellation,
  goods,
} from "./season";
import { catalog, demo, money, orderStatus } from "./order";
document.title = "Pawfect Studio｜" + year + " 新春限定";
function Title({ n, text }: { n: string; text: string }) {
  return (
    <h2>
      <i>{n}</i>
      {text}
    </h2>
  );
}
function ProductPhoto({src, label}: {src: string; label: string}) {
  const popup = useRef<HTMLDialogElement>(null);
  return <>
    <button type="button" className="photo" aria-label={"放大查看" + label}
      onClick={() => popup.current?.showModal()}>
      <img src={src} alt={label} />
      <ZoomIn size={17} />
    </button>
    <dialog className="viewer" ref={popup} aria-label={label}
      onClick={event => { if (event.target === event.currentTarget) popup.current?.close(); }}>
      <div>{label}<button type="button" onClick={()=>popup.current?.close()}>關閉 ×</button></div>
      <img src={src} alt={label} />
    </dialog>
  </>;
}

function DrawingNotes({ brief = false }: { brief?: boolean }) {
  return (
    <p>{!brief && "全新委託的手繪插畫可小幅調整，如需大幅修改或重畫，將酌收費用。"}詳見
      <a className="drawing-link" href="https://www.pawfectstudiotw.com/drawing#drawing-notes" target="_blank" rel="noopener noreferrer">插畫委託與修改規範</a>。
    </p>
  );
}

function App() {
  const [mode, setMode] = useState(0),
    [qty, setQty] = useState<Record<string, number>>({}),
    [pet, P] = useState(""),
    [buyer, B] = useState(""),
    [note, N] = useState(""),
    [copied, C] = useState("");
  const groups = catalog(mode),
    extras = groups.slice(goods.length);
  const items = groups.flatMap((g) =>
    g.reason
      ? []
      : g.rows
          .filter((r) => qty[r.id])
          .map((r) => ({
            ...r,
            name: g.name,
            spec: g.spec,
            extra: g.key === "extra",
            count: qty[r.id],
            sum: r.price * qty[r.id],
          })),
  );
  const total = items.reduce((s, r) => s + r.sum, 0),
    extra = items.reduce((s, r) => s + (r.extra ? r.sum : 0), 0);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const unavailable = orderStatus;
  const drawings = portraits.map(({part, price}) => {
    const count = mode === 1 && !unavailable ? counts[part] ?? 0 : 0;
    return {part, price, count, sum: price * count};
  });
  const selected = drawings.filter(d => d.count > 0);
  const hasDrawings = selected.length > 0;
  const fee = selected.reduce((sum, d) => sum + d.sum, 0);
  const estimate = total + fee;
  const gap = freeShippingThreshold - estimate;
  const splitShipping = `台灣訂單的年前及年後商品合併計算、分批寄送。單筆消費滿 ${money(freeShippingThreshold)}，兩次寄送皆免運。未滿額也只需支付一次運費。`;
  const defects = <>收到商品如有瑕疵，請立即聯繫<a className="drawing-link" href={fallback} target="_blank" rel="noopener noreferrer">官方 LINE 客服</a>。</>;
  const questions = [
    ["新春商品可以在過年前收到嗎？", <p>使用既有手繪插畫或毛孩照片製作的紅包袋及斗方春聯，台灣配送可於年前收到。電子圖檔於年前寄出。{leadTime}</p>],
    ["可以更換新春賀詞或調整排版嗎？", <p>新春賀詞固定，恕不提供更換。因年前製作時間有限，新春限定商品採固定版型設計，將由插畫師依照每位毛孩的特色，調整合適的大小、位置及整體構圖，呈現最適合毛孩的樣貌。商品套版恕不提供排版預覽、校稿及修改服務，能接受再下單唷！</p>],
    ["委託全新手繪插畫可以修改嗎？", <DrawingNotes />],
    ["需要提供什麼樣的毛孩照片？", <p>{photoGuide} 若有多隻毛孩，請一併告知每款的毛孩安排。</p>],
    ["電子圖檔何時、如何收到？", <p>{emailDelivery}圖檔僅供個人收藏及社群分享，嚴禁商用或自行翻印。如有商業用途或自行印製產品需求，請私訊另外購買圖檔授權。</p>],
    ["年前及年後商品一起購買，運費如何計算？", <p>{splitShipping}插畫繪製費與電子圖檔也計入免運門檻。{deliveryInfo}</p>],
    ["付款後可以取消訂單嗎？", <p>商品皆為專屬客製化製作，{cancellation}</p>],
    ["收到商品有瑕疵怎麼辦？", <p>{defects}我們會協助您處理。</p>],
    ["超過 3 隻毛孩要怎麼選購？", <p>{petLimit}</p>],
    ["海外訂單如何付款及寄送？", <p>{overseas}</p>],
  ] as const;
  const offer = `台灣單筆消費滿 ${money(freeShippingThreshold)} 享免運`;
  const progress = gap <= 0 ? "台灣配送已享滿額免運" : estimate ? `再消費 ${money(gap)} 即享台灣免運` : offer;
  const shipping = gap <= 0 ? progress : progress + "。" + deliveryInfo;
  const breakdown = hasDrawings
    ? [...selected.map(d => `手繪插畫・${d.part}：${money(d.price)} × ${d.count} 隻＝${money(d.sum)}`),
       "繪製費合計：" + money(fee)].join("\n")
    : fees;
  function adjust(part: string, delta: number) {
    setCounts(prev => ({...prev, [part]: Math.max(0, (prev[part] ?? 0) + delta)}));
  }
  const excluded = groups
    .filter((g) => g.reason && g.rows.some((r) => qty[r.id]))
    .map((g) => g.name);
  const message = [
    (demo ? "【試算預覽・非正式訂單】\n" : "") +
      "【Pawfect Studio｜" +
      year +
      " 新春限定訂購】",
    "客製化方式：" + methods[mode][0],
    mode === 0
      ? "毛孩名字：" +
        (pet || "未填寫") +
        "\n原訂單大名：" +
        (buyer || "未填寫")
      : "",
    "－訂購商品－",
    ...items.map(
      (r) =>
        (r.extra ? "加購（年後收貨）・" : "") +
        r.name +
        " " +
        r.label +
        (r.spec ? "（" + r.spec + "）" : "") +
        "\n" +
        money(r.price) +
        " × " +
        r.count +
        r.unit +
        "＝" +
        money(r.sum),
    ),
    "其中加購金額：" + money(extra) + "\n商品金額合計：" + money(total),
    mode === 1 ? breakdown : "",
    hasDrawings ? "試算合計（含繪製費）：" + money(estimate) : "",
    "毛孩安排說明／備註：\n" + (note || "無"),
    shipping,
    overseas,
    "以上為訂購需求，實際訂單金額及交期以客服確認為準。",
  ]
    .filter(Boolean)
    .join("\n\n");
  useEffect(() => C(""), [message]);
  const url =
    "https://line.me/R/oaMessage/" +
    encodeURIComponent(line) +
    "/?" +
    encodeURIComponent(message);
  function rows(g: (typeof groups)[number]) {
    return g.rows.map((r) => {
      const q = g.reason ? 0 : qty[r.id] || 0;
      return (
        <div className={"row " + (q ? "selected" : "")} key={r.id}>
          {!g.img &&
            (r.img ? (
              <ProductPhoto src={r.img} label={g.name + "・" + r.label} />
            ) : (
              <span className="blank" title={g.name + r.label}>
                <Picture size={21} />
                待公開
              </span>
            ))}
          <div className="item">
            {r.label}
            <strong>{money(r.price)}</strong>
          </div>
          <div className="step">
            {[-1, 1].map((d) => (
              <button
                key={d}
                disabled={!!g.reason || (d < 0 && !q)}
                aria-label={(d > 0 ? "增加" : "減少") + g.name + r.label}
                onClick={() => setQty({ ...qty, [r.id]: q + d })}
              >
                {d > 0 ? <Plus /> : <Minus />}
              </button>
            ))}
            <b>{q}</b>
          </div>
        </div>
      );
    });
  }
  return (
    <>
      <header id="home">
        <a href="#home" className="brand">
          <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
            <ellipse cx="4.5" cy="13" rx="3" ry="4.2" transform="rotate(-26 4.5 13)" />
            <ellipse cx="11.6" cy="6.8" rx="3.3" ry="4.7" transform="rotate(-10 11.6 6.8)" />
            <ellipse cx="20.4" cy="6.8" rx="3.3" ry="4.7" transform="rotate(10 20.4 6.8)" />
            <ellipse cx="27.5" cy="13" rx="3" ry="4.2" transform="rotate(26 27.5 13)" />
            <path d="M16 13C11 13 10 17 6 21C2 26 6 31 11 29Q16 27 21 29C26 31 30 26 26 21C22 17 21 13 16 13Z" />
          </svg>
          Pawfect Studio
        </a>
        <nav>
          <a href="#choose">客製方式</a>
          <a href="#goods">新春商品</a>
          <a href="#info">訂購須知</a>
        </nav>
        <a href="#order" className="bag">
          <ShoppingBag size={18} />
          訂單明細 <b>{items.reduce((v, r) => v + r.count, 0)}</b>
        </a>
      </header>
      <main>
        <section id="choose">
          {banner && (
            <h1 className="season-banner">
              <img width="720" height="324" src={banner} alt={`${year} 客製化紅包袋、春聯`} />
            </h1>
          )}
          <div className="offer">{offer}｜年前、年後商品合併計算</div>
          <Title n="01" text="選擇客製化方式" />
          <div className="cards">
            {methods.map(([name, desc], i) => (
              <button
                key={name}
                aria-pressed={mode === i}
                onClick={() => setMode(i)}
              >
                <span className="letter">{"ABC"[i]}</span>
                <span className="radio">
                  {mode === i && <Check size={15} />}
                </span>
                <h3>{name}</h3>
                {desc}
                <strong>
                  {
                    [
                      "沿用圖檔・免繪製費",
                      "選擇繪製部位試算・交期另洽客服",
                      "已含去背及處理費",
                    ][i]
                  }
                </strong>
                {i === 1 && unavailable && <small>{unavailable}</small>}
              </button>
            ))}
          </div>
          {mode === 2 && <p className="delivery-note">{photoGuide}</p>}
          {mode === 1 && (
            <div className="drawing">
              <h3>選擇繪製部位</h3>
              <p>製作紅包袋、斗方春聯，繪製頭部即可。</p>
              <p>各部位可自由搭配，請分別選擇繪製隻數。同一張插畫用於多組商品，只需計算一次。</p>
              <DrawingNotes brief />
              <div className="parts" role="group" aria-label="繪製部位">
                {drawings.map(({part, price, count, sum}) => (
                  <div key={part} className={count ? "row selected" : "row"}>
                    <div><b>{part}</b><div>{money(price)}／隻</div>
                      {count > 0 && <strong>小計 {money(sum)}</strong>}
                    </div>
                    <div className="step">
                      <button aria-label={"減少" + part + "繪製隻數"} disabled={!count} onClick={() => adjust(part,-1)}><Minus /></button>
                      <button aria-label={"增加" + part + "繪製隻數"} disabled={!!unavailable} onClick={() => adjust(part,1)}><Plus /></button>
                      <b>{count}</b>
                    </div>
                  </div>
                ))}
              </div>
              <strong aria-live="polite">{unavailable || (hasDrawings ? "繪製費合計：" + money(fee) : "尚未選擇繪製部位，目前試算未含繪製費。")}</strong>
              <p className="warn">{leadTime}</p>
            </div>
          )}
        </section>
        <section id="goods">
          <Title n="02" text="選購新春限定商品" />
          <p className="warn">新春賀詞為固定設計，恕不提供更換。新春限定商品採固定版型，套版後不提供排版預覽、校稿及修改服務。</p>
          <p>
            {petLimit}兩隻毛孩想分開製作，也可選單隻款 2 組。
          </p>
          <div className="cards">
            {groups.slice(0, goods.length).map((g, i) => {
              const Icon = [Mail, Diamond, Smartphone][i];
              return (
                <article key={g.name}>
                  <h3>
                    <Icon />
                    {g.name}
                  </h3>
                  {g.spec}
                  {goods[i].size && <div>尺寸　{goods[i].size}</div>}
                  {g.key === "digital" ? (
                    <ul className="product-note digital-notes">
                      {goods[i].description.split("\n").map(note => <li key={note}>{note}</li>)}
                    </ul>
                  ) : <p className="product-note">{goods[i].description}</p>}
                  {g.reason && <small><b>{g.reason}</b></small>}
                  {rows(g)}
                  {goods[i].back !== undefined && (
                    <div className="shared-back">
                      {goods[i].back && <ProductPhoto src={goods[i].back!} label="紅包袋・三款共用背面" />}
                      <div>三款紅包袋的背面設計相同
                        {goods[i].back && <small>點選圖片可放大查看</small>}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
        <section>
          <Title n="03" text="其他實體商品加購" />
          <div className="delivery-note">
            <strong>本區所有加購商品一律於農曆年後才能收到。</strong>
            三種客製化方式皆可加購，實際交期由客服確認。
            <div>{splitShipping}</div>
          </div>
          {extras[0].reason && (
            <p className="warn">
              {extras[0].reason} 可透過 <a href={fallback}>官方 LINE</a> 詢問。
            </p>
          )}
          <div className="extras">
            {extras.map((g) => (
              <details key={g.name}>
                <summary>
                  <img src={g.img} alt="" loading="lazy" />
                  <span>{g.name}<small>年後收貨</small></span>
                  <ChevronDown size={19} />
                </summary>
                {rows(g)}
              </details>
            ))}
          </div>
        </section>
        <section>
          <Title n="04" text="毛孩資料與備註" />
          {mode === 0 && (
            <>
              <p>
                若您曾委託 Pawfect
                繪製插畫，請填寫毛孩名字及當時下單使用的大名，方便我們查詢原有圖檔。尚未委託過繪製的顧客不需填寫。
              </p>
              <div className="fields">
                <label>
                  毛孩名字
                  <input
                    value={pet}
                    onChange={(e) => P(e.target.value)}
                    placeholder="咪咪、毛毛"
                  />
                </label>
                <label>
                  您的訂單大名
                  <input
                    value={buyer}
                    onChange={(e) => B(e.target.value)}
                    placeholder="王小姐"
                  />
                </label>
              </div>
            </>
          )}
          <label>
            毛孩安排說明／備註
            <p>
              若訂購多份商品，並希望使用不同毛孩製作，請於此處註明各商品對應的毛孩名字及數量。
            </p>
            <textarea
              rows={4}
              value={note}
              onChange={(e) => N(e.target.value)}
              placeholder={
                "單隻款紅包袋2組：咪咪1組、毛毛1組。\n雙隻款春聯1組：咪咪＋毛毛。\n單隻款電子圖檔1份：咪咪。"
              }
            />
          </label>
        </section>
        <section id="order">
          <Title n="05" text="訂單明細與試算" />
          {excluded.length > 0 && (
            <p className="warn">目前不適用，已排除：{excluded.join("、")}</p>
          )}
          <div className="receipt">
            {total ? (
              <pre>{message}</pre>
            ) : (
              <>
                {methods[mode][0]} · 尚未選購商品
                <p>
                  {mode === 1 && <span style={{whiteSpace:"pre-line"}}>{breakdown}<br /></span>}
                  {shipping}
                </p>
              </>
            )}
            <h3>
              {hasDrawings ? "試算合計（含繪製費）" : "商品金額合計"} <span>{money(estimate)}</span>
            </h3>
          </div>
          <p>{reminder} 台灣訂單確認後由客服提供綠界付款連結。照片請直接傳至 LINE。</p>
          <p>{overseas}試算金額未含海外手續費、國際運費及稅金。</p>
          <div className="actions">
            <button
              disabled={!total}
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(message);
                  C("已複製訂單明細");
                } catch {
                  const range = document.createRange();
                  range.selectNodeContents(document.querySelector("pre")!);
                  window.getSelection()?.removeAllRanges();
                  window.getSelection()?.addRange(range);
                  C("已選取明細，請手動複製");
                }
              }}
            >
              <Copy size={17} />
              複製訂單明細
            </button>
            <button
              disabled={!total}
              onClick={() => {
                window.open(url, "_blank", "noopener,noreferrer");
              }}
            >
              傳送訂購需求至 LINE <ArrowRight size={18} />
            </button>
          </div>
          <div role="status">{copied}</div>
          <p>
            若文字未自動帶入，請複製後貼至{" "}
            <a href={fallback} target="_blank" rel="noreferrer">
              Pawfect 官方 LINE
            </a>
            。{demo && "目前為測試預覽，請勿送出正式訂單。"}
          </p>
        </section>
        <section id="info">
          <Title n="06" text="訂購須知" />
          <p className="warn">因年前時間有限，額滿收單會在 <a className="drawing-link" href="https://www.instagram.com/hedy_painting/" target="_blank" rel="noopener noreferrer">Instagram</a> 公告，建議盡早下單！</p>
          <p>✦　新春商品採固定版型，不提供套版校稿及賀詞更換。</p>
          <p>✦　{cancellation}</p>
          <p>✦　{defects}</p>
          <p>✦　{overseas}</p>
        </section>
        <section id="faq">
          <Title n="07" text="常見問題 Q&A" />
          {questions.map(([question, answer], i) => (
            <details key={question}>
              <summary><span>Q{i + 1}</span>{question}</summary>
              {answer}
            </details>
          ))}
        </section>
      </main>
      <footer>
        <div>
          <small>
            {demo ? "預覽試算" : "試算合計"}
            {hasDrawings ? " · 含繪製費" : mode === 1 ? " · 未含繪製費" : ""}
          </small>
          <b aria-live="polite">{money(estimate)}</b>
          <small className="shipping-status" aria-live="polite">{progress}</small>
        </div>
        <a href="#order">
          查看訂單 <ArrowRight size={17} />
        </a>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
