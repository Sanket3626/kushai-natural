import mango from "./assets/kushai-amrapali-mango.jpg";
import turmeric from "./assets/kushai-turmeric-powder.jpg";
import chilli from "./assets/kushai-chilli-powder.jpg";
import naturalHoney from "./assets/kushai-natural-honey.jpg";
import pureHoney from "./assets/kushai-pure-honey.jpg";
import mini from "./assets/kushai-honey-50g.jpg";
import valTransparency from "./assets/value-transparency.jpg";
import valFarming from "./assets/value-farming.jpg";
import valDirect from "./assets/value-direct.jpg";

export const WHATSAPP_NUMBER = "919356966488";
export const WA_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;
export const WA_CATALOG = `https://wa.me/c/${WHATSAPP_NUMBER}`;
export const WA_OTHER = `${WA_LINK}?text=${encodeURIComponent(
  "Hello Kushai Naturals, please share availability of other products like pickles, ghee, fruits or vegetables.",
)}`;
export const MAPS_LINK = "https://maps.app.goo.gl/wdb9CVtt41mQ9oKu9?g_st=aw";
export const PHONE_DISPLAY = "+91 93569 66488";
export const FSSAI = "21525073001214";

export const IMAGES = { mango, turmeric, chilli, naturalHoney, pureHoney, mini };
export const VALUE_IMAGES = {
  transparency: valTransparency,
  farming: valFarming,
  direct: valDirect,
};

export type Category = "produce" | "spices" | "honey";

export interface Product {
  id: string;
  cat: Category;
  img: string;
  tag: string; // literal or translation key
  tagIsKey?: boolean;
  typeKey: string;
  titleKey: string;
  descKey: string;
  price: number;
  mrp: number;
  name: string; // English name used in WhatsApp message
  unit: string; // basket unit
  waName: string;
  waUnit: string;
  glow: string; // gradient behind photo
  fit?: "contain" | "cover";
}

export const PRODUCTS: Product[] = [
  {
    id: "mango",
    cat: "produce",
    img: mango,
    tag: "tagSeasonal",
    tagIsKey: true,
    typeKey: "typeProduce",
    titleKey: "p1Title",
    descKey: "p1Desc",
    price: 200,
    mrp: 250,
    name: "Farm Fresh Amrapali Mango",
    unit: "Unit/box to confirm",
    waName: "Farm Fresh Amrapali Mango",
    waUnit: "Unit/quantity to confirm",
    glow: "from-[#fff3cf] via-[#fce5a8] to-[#f7d27a]",
    fit: "contain",
  },
  {
    id: "turmeric",
    cat: "spices",
    img: turmeric,
    tag: "500 G · KHANDESHI",
    typeKey: "typeSpices",
    titleKey: "p2Title",
    descKey: "p2Desc",
    price: 230,
    mrp: 250,
    name: "Turmeric Powder (500 g)",
    unit: "500 g",
    waName: "Turmeric Powder",
    waUnit: "500 g",
    glow: "from-[#fff6cc] via-[#fbe89c] to-[#f5d55c]",
    fit: "contain",
  },
  {
    id: "chilli",
    cat: "spices",
    img: chilli,
    tag: "500 G · KHANDESHI",
    typeKey: "typeSpices",
    titleKey: "p3Title",
    descKey: "p3Desc",
    price: 220,
    mrp: 230,
    name: "Chilli Powder (500 g)",
    unit: "500 g",
    waName: "Chilli Powder",
    waUnit: "500 g",
    glow: "from-[#ffebe3] via-[#fbd0c2] to-[#f6ad97]",
    fit: "contain",
  },
  {
    id: "natural-honey",
    cat: "honey",
    img: naturalHoney,
    tag: "250 G · KUSHAI",
    typeKey: "typeHoney",
    titleKey: "p4Title",
    descKey: "p4Desc",
    price: 180,
    mrp: 200,
    name: "Kushai Natural Honey",
    unit: "250 g (confirm)",
    waName: "Kushai Natural Honey",
    waUnit: "250 g",
    glow: "from-[#fff0b8] via-[#ffc83d] to-[#e8940a]",
  },
  {
    id: "pure-honey",
    cat: "honey",
    img: pureHoney,
    tag: "KUSHAI · FAMILY PACK",
    typeKey: "typeHoney",
    titleKey: "p5Title",
    descKey: "p5Desc",
    price: 360,
    mrp: 400,
    name: "Kushai Pure Honey",
    unit: "Family jar (confirm)",
    waName: "Kushai Pure Honey",
    waUnit: "Family jar",
    glow: "from-[#ffe9a8] via-[#f9b934] to-[#d98200]",
  },
  {
    id: "mini-honey",
    cat: "honey",
    img: mini,
    tag: "50 G · MINI JAR",
    typeKey: "typeHoney",
    titleKey: "p6Title",
    descKey: "p6Desc",
    price: 36,
    mrp: 40,
    name: "Honey (50 g)",
    unit: "50 g",
    waName: "Honey 50 g",
    waUnit: "50 g",
    glow: "from-[#fff2c4] via-[#ffd05c] to-[#eba015]",
  },
];

export interface BasketLine {
  id: string;
  product: string;
  price: number;
  unit: string;
}

const byId = (id: string): BasketLine => {
  const p = PRODUCTS.find((x) => x.id === id)!;
  return { id: p.id, product: p.name, price: p.price, unit: p.unit };
};

export const COMBOS = [
  {
    id: "spice-duo",
    titleKey: "c1Title",
    descKey: "c1Desc",
    price: 450,
    emoji: "🌶️",
    accent: "from-[#f4a81d] to-[#c2402b]",
    imgs: [turmeric, chilli],
    items: [byId("turmeric"), byId("chilli")],
  },
  {
    id: "honey-trio",
    titleKey: "c2Title",
    descKey: "c2Desc",
    price: 576,
    emoji: "🍯",
    accent: "from-[#ffd77a] to-[#e08a00]",
    imgs: [naturalHoney, pureHoney, mini],
    items: [
      { id: "natural-honey", product: "Kushai Natural Honey", price: 180, unit: "Pack size to confirm" },
      { id: "pure-honey", product: "Kushai Pure Honey", price: 360, unit: "Pack size to confirm" },
      byId("mini-honey"),
    ],
  },
  {
    id: "orchard-box",
    titleKey: "c3Title",
    descKey: "c3Desc",
    price: 380,
    emoji: "🥭",
    accent: "from-[#5a9a3f] to-[#f4a81d]",
    imgs: [mango, naturalHoney],
    items: [byId("mango"), { id: "natural-honey", product: "Kushai Natural Honey", price: 180, unit: "Pack size to confirm" }],
  },
];

export const waEnquiry = (p: Product) =>
  `${WA_LINK}?text=${encodeURIComponent(
    `Hello Kushai Naturals, I would like to enquire about ${p.waName}. Catalog price shown: ₹${p.price}. Pack size: ${p.waUnit}. Please confirm current price, stock, delivery availability and charges.`,
  )}`;
