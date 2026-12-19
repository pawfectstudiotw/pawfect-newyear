import { live, goods, variants } from "./season";
import extras from "./extras.json";
export const demo = import.meta.env.MODE === "demo";
export const money = (v: number) => "NT$" + v.toLocaleString("en-US");
export const orderStatus = !demo && !live ? "尚未開放收單" : "";
export function catalog(mode: number) {
  const photo = Number(mode === 2);
  const groups = goods.map((g, i) => {
    const key = g.keys[photo];
    return {
      name: g.name,
      spec: g.spec,
      key,
      reason: orderStatus,
      img: "",
      rows: variants.map((label, j) => ({
        id: i + "-" + j,
        label,
        img: g.images[j],
        price: g.prices[photo][j],
        unit: g.unit,
      })),
    };
  });
  return [
    ...groups,
    ...extras.map((g, i) => ({
      name: g.name,
      spec: "",
      key: "extra",
      reason: orderStatus,
      img: g.img,
      rows: g.opts.map(([label, price], j) => ({
        id: "x" + i + "-" + j,
        label: String(label),
        price: Number(price),
        unit: "",
        img: "",
      })),
    })),
  ];
}
