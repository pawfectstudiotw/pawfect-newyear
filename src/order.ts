import { live, goods, variants } from "./season";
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
        code: g.codes[j],
        label,
        img: g.images[j],
        price: g.prices[photo][j],
        unit: g.unit,
      })),
    };
  });
  return groups;
}
