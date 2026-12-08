import lrp from "@/assets/lrp-anthelios.png.asset.json";
import baleaBody from "@/assets/balea-body.png.asset.json";
import tanning from "@/assets/tanning.png.asset.json";
import maybelline from "@/assets/maybelline.png.asset.json";
import cerave from "@/assets/cerave.png.asset.json";
import baleaDeo from "@/assets/balea-deo.png.asset.json";
import baleaParfum from "@/assets/balea-parfum.png.asset.json";
import wasserspray from "@/assets/balea-wasserspray.png.asset.json";

export const CATEGORIES = ["All", "Skincare", "Sun Care", "Cosmetics", "Body Care", "Deodorants"] as const;
export type Category = Exclude<(typeof CATEGORIES)[number], "All">;

export type Product = {
  id: string; name: string; category: Category; price: number; image: string;
  short: string; description: string; usage: string; size: string;
};

export const PRODUCTS: Product[] = [
  { id: "lrp-anthelios", name: "La Roche-Posay Anthelios UVMune 400 SPF50+", category: "Sun Care", price: 4900, image: lrp.url, size: "50 ml",
    short: "Oil-control gel-cream, very high protection.", description: "Dermatological sunscreen with Mexoryl 400 filter for very high UVA/UVB protection. Dry-touch, matte finish, ideal for combination to oily skin.", usage: "Apply generously before sun exposure. Reapply every 2 hours and after swimming." },
  { id: "tanning-oil", name: "Hawaiian Tropic & Carroten Tanning Oils", category: "Sun Care", price: 2800, image: tanning.url, size: "200 ml",
    short: "Bronzing oils & butters for a golden tan.", description: "Our selection of tanning oils and bronzing butters from Hawaiian Tropic, Carroten, Malibu and Sun Bum for a deep, even, glowing tan.", usage: "Apply evenly on skin before sun exposure. Reapply after swimming." },
  { id: "cerave-blemish", name: "CeraVe Blemish Control Cleanser", category: "Skincare", price: 3900, image: cerave.url, size: "236 ml",
    short: "Salicylic acid, niacinamide & 3 ceramides.", description: "Foaming gel cleanser for blemish-prone skin. Unclogs pores and reduces shine while protecting the skin barrier.", usage: "Massage onto wet face morning and evening, then rinse thoroughly." },
  { id: "balea-wasserspray", name: "Balea Wasserspray (Melone, Rose, Aqua, Cocos)", category: "Skincare", price: 900, image: wasserspray.url, size: "150 ml",
    short: "Refreshing face & body mist.", description: "A pure refreshing water mist for face and body, also usable to set makeup. Available in Melon, Rose, Aqua and Coconut.", usage: "Spray from 20 cm onto face and body whenever you need a refresh." },
  { id: "maybelline-fitme", name: "Maybelline Fit Me Matte + Poreless Foundation", category: "Cosmetics", price: 2600, image: maybelline.url, size: "30 ml",
    short: "Natural matte finish, blurs pores.", description: "Maybelline's best-selling foundation for normal to oily skin. Also available: Sky High mascara, Instant Eraser concealer, Lasting Fix spray and more.", usage: "Apply with a brush, sponge or fingertips, blending from the centre of the face outward." },
  { id: "balea-body", name: "Balea Body Creme Collection", category: "Body Care", price: 1200, image: baleaBody.url, size: "500 ml",
    short: "Shea, vanilla & coconut body creams.", description: "Rich Balea body creams, lotions, scrubs and shower gels — Sheabutter & Arganöl, Vanille & Kokos and more — for soft, scented skin.", usage: "Apply to clean, dry skin and massage until absorbed." },
  { id: "balea-parfum-deo", name: "Balea Parfum Deodorant", category: "Deodorants", price: 850, image: baleaParfum.url, size: "150 ml",
    short: "0% aluminium, 24h perfumed freshness.", description: "Perfumed deodorants in Pure Elegance, Pink Blossom, Glamorous Moment and Golden Moon. Vegan and aluminium-free.", usage: "Shake well and spray from 15 cm onto underarms." },
  { id: "balea-men-deo", name: "Balea & Balea Men Anti-Transpirant", category: "Deodorants", price: 950, image: baleaDeo.url, size: "200 ml",
    short: "Extra Dry, Invisible Dry, Sensitive, 5in1.", description: "Reliable 48–72h anti-perspirant protection for men and women, including Sensitive 0% aluminium versions.", usage: "Shake well and spray onto dry underarms." },
];

export const WILAYAS = ["Adrar","Chlef","Laghouat","Oum El Bouaghi","Batna","Béjaïa","Biskra","Béchar","Blida","Bouira","Tamanrasset","Tébessa","Tlemcen","Tiaret","Tizi Ouzou","Alger","Djelfa","Jijel","Sétif","Saïda","Skikda","Sidi Bel Abbès","Annaba","Guelma","Constantine","Médéa","Mostaganem","M'Sila","Mascara","Ouargla","Oran","El Bayadh","Illizi","Bordj Bou Arréridj","Boumerdès","El Tarf","Tindouf","Tissemsilt","El Oued","Khenchela","Souk Ahras","Tipaza","Mila","Aïn Defla","Naâma","Aïn Témouchent","Ghardaïa","Relizane","Timimoun","Bordj Badji Mokhtar","Ouled Djellal","Béni Abbès","In Salah","In Guezzam","Touggourt","Djanet","El M'Ghair","El Meniaa"];

export const formatDA = (n: number) => `${n.toLocaleString("fr-DZ").replace(/\u202f|\u00a0/g, " ")} DA`;

export type CartItem = { id: string; qty: number };
export const cartTotal = (items: CartItem[]) =>
  items.reduce((s, i) => s + (PRODUCTS.find((p) => p.id === i.id)?.price ?? 0) * i.qty, 0);
