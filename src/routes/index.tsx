import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Search, ShoppingBag, X, Minus, Plus, Trash2, Check } from "lucide-react";
import introVideo from "@/assets/intro.mp4.asset.json";
import { CATEGORIES, PRODUCTS, WILAYAS, formatDA, cartTotal, type CartItem, type Product } from "@/lib/shop";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "fibi storedz — Beauty & Skincare Algérie" },
      { name: "description", content: "Shop La Roche-Posay, CeraVe, Maybelline, Balea and more. Cash on delivery to all 58 wilayas." },
      { property: "og:title", content: "fibi storedz — Beauty & Skincare Algérie" },
      { property: "og:description", content: "Luxury beauty, delivered. Paiement à la livraison." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Logo({ light }: { light?: boolean }) {
  return (
    <span className={`font-serif tracking-[0.25em] uppercase ${light ? "text-cream" : "text-foreground"}`}>
      fibi <span className="text-gold italic normal-case tracking-normal">storedz</span>
    </span>
  );
}

function Gate({ onEnter }: { onEnter: () => void }) {
  const [leaving, setLeaving] = useState(false);
  return (
    <div className={`fixed inset-0 z-[100] bg-overlay transition-opacity duration-[1200ms] ${leaving ? "pointer-events-none opacity-0" : "opacity-100"}`}>
      <video className="absolute inset-0 h-full w-full object-cover" src={introVideo.url} autoPlay muted loop playsInline />
      <div className="absolute inset-0 bg-overlay/50" />
      <div className="relative flex h-full flex-col items-center justify-center px-6 text-center animate-in fade-in duration-1000">
        <p className="eyebrow text-gold">Est. 2026 · Alger</p>
        <h1 className="mt-6 text-5xl text-cream sm:text-7xl md:text-8xl"><Logo light /></h1>
        <p className="mt-6 max-w-md font-serif text-xl italic text-cream/85 sm:text-2xl">The quiet luxury of pure ritual.</p>
        <button
          onClick={() => { setLeaving(true); setTimeout(onEnter, 1200); }}
          className="eyebrow mt-12 border border-gold px-10 py-4 text-cream transition-all duration-500 hover:bg-gold hover:text-accent-foreground"
        >
          Enter Boutique
        </button>
      </div>
    </div>
  );
}

function Index() {
  const [entered, setEntered] = useState(false);
  const [gateGone, setGateGone] = useState(false);
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All");
  const [q, setQ] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [detail, setDetail] = useState<Product | null>(null);

  useEffect(() => {
    const s = localStorage.getItem("ml-cart");
    if (s) setCart(JSON.parse(s));
  }, []);
  useEffect(() => { localStorage.setItem("ml-cart", JSON.stringify(cart)); }, [cart]);
  useEffect(() => { document.body.style.overflow = !gateGone || cartOpen || detail ? "hidden" : ""; }, [gateGone, cartOpen, detail]);

  const list = useMemo(() => PRODUCTS.filter((p) =>
    (cat === "All" || p.category === cat) &&
    (p.name + p.short + p.category).toLowerCase().includes(q.toLowerCase())), [cat, q]);

  const count = cart.reduce((s, i) => s + i.qty, 0);
  const add = (id: string) => setCart((c) => c.some((i) => i.id === id) ? c.map((i) => i.id === id ? { ...i, qty: i.qty + 1 } : i) : [...c, { id, qty: 1 }]);
  const setQty = (id: string, d: number) => setCart((c) => c.map((i) => i.id === id ? { ...i, qty: i.qty + d } : i).filter((i) => i.qty > 0));

  return (
    <>
      {!gateGone && <Gate onEnter={() => { setEntered(true); setGateGone(true); }} />}
      <div className={`min-h-screen transition-opacity duration-1000 ${entered ? "opacity-100" : "opacity-0"}`}>
        <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md">
          <div className="mx-auto grid max-w-7xl grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 px-4 py-4 sm:px-8">
            <a href="/" className="text-lg sm:text-xl"><Logo /></a>
            <label className="mx-auto flex w-full max-w-md items-center gap-2 border-b border-border px-1 py-1.5 focus-within:border-gold">
              <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search the boutique…" className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
            </label>
            <button onClick={() => setCartOpen(true)} aria-label="Open cart" className="relative p-2 transition-colors hover:text-gold">
              <ShoppingBag className="h-5 w-5" />
              {count > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[10px] font-medium text-accent-foreground">{count}</span>}
            </button>
          </div>
        </header>

        <section className="mx-auto max-w-7xl px-4 pb-10 pt-16 text-center sm:px-8 sm:pt-24">
          <p className="eyebrow text-gold">The Collection</p>
          <h2 className="mt-4 text-4xl sm:text-6xl">Rituals of <em className="text-gold">pure</em> beauty</h2>
          <p className="mx-auto mt-5 max-w-xl text-muted-foreground">Authentic skincare, sun care, makeup and body care from the brands you love — delivered to your door, paid on arrival.</p>
          <div className="mt-12 flex flex-wrap justify-center gap-2 sm:gap-3">
            {CATEGORIES.map((c) => (
              <button key={c} onClick={() => setCat(c)}
                className={`eyebrow border px-4 py-2.5 transition-all duration-300 ${cat === c ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-gold hover:text-gold"}`}>
                {c}
              </button>
            ))}
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl grid-cols-1 gap-x-6 gap-y-12 px-4 pb-24 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
          {list.map((p) => (
            <article key={p.id} className="group flex flex-col">
              <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                <img src={p.image} alt={p.name} loading="lazy" width={1024} height={1280} className="h-full w-full object-contain bg-card transition-transform duration-[1200ms] ease-out group-hover:scale-110" />
                <span className="eyebrow absolute left-3 top-3 bg-cream/90 px-3 py-1.5 text-[0.6rem] text-foreground">{p.category}</span>
              </div>
              <div className="flex flex-1 flex-col pt-5">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-2xl">{p.name}</h3>
                  <span className="shrink-0 font-medium text-gold">{formatDA(p.price)}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{p.short}</p>
                <div className="mt-5 grid grid-cols-2 gap-2">
                  <button onClick={() => add(p.id)} className="btn-dark eyebrow py-3">Add to Cart</button>
                  <button onClick={() => setDetail(p)} className="eyebrow border border-border py-3 transition-colors hover:border-gold hover:text-gold">View Details</button>
                </div>
              </div>
            </article>
          ))}
          {list.length === 0 && <p className="col-span-full py-20 text-center font-serif text-2xl italic text-muted-foreground">No products match your search.</p>}
        </section>

        <footer className="border-t py-10 text-center">
          <Logo />
          <p className="mt-3 text-xs text-muted-foreground">Paiement à la livraison · 58 wilayas</p>
          <p className="mt-2 text-xs text-muted-foreground">Designed &amp; Developed by Yaniss Rassim</p>
        </footer>
      </div>

      {detail && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-overlay/60 p-4 animate-in fade-in" onClick={() => setDetail(null)}>
          <div className="relative grid max-h-[90vh] w-full max-w-4xl overflow-y-auto bg-card md:grid-cols-2 animate-in zoom-in-95" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setDetail(null)} aria-label="Close" className="absolute right-3 top-3 z-10 bg-cream/80 p-2"><X className="h-4 w-4" /></button>
            <img src={detail.image} alt={detail.name} className="h-64 w-full bg-card object-contain md:h-full" />
            <div className="p-6 sm:p-10">
              <p className="eyebrow text-gold">{detail.category} · {detail.size}</p>
              <h3 className="mt-3 text-4xl">{detail.name}</h3>
              <p className="mt-2 text-xl text-gold">{formatDA(detail.price)}</p>
              <p className="mt-6 text-sm leading-relaxed">{detail.description}</p>
              <h4 className="eyebrow mt-8 font-sans">How to use</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{detail.usage}</p>
              <button onClick={() => { add(detail.id); setDetail(null); setCartOpen(true); }} className="btn-gold eyebrow mt-8 w-full py-4">Add to Cart</button>
            </div>
          </div>
        </div>
      )}

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} setQty={setQty} remove={(id) => setCart((c) => c.filter((i) => i.id !== id))} clear={() => setCart([])} />
    </>
  );
}

function CartDrawer({ open, onClose, cart, setQty, remove, clear }: {
  open: boolean; onClose: () => void; cart: CartItem[]; setQty: (id: string, d: number) => void; remove: (id: string) => void; clear: () => void;
}) {
  const [step, setStep] = useState<"cart" | "checkout" | "done">("cart");
  const [form, setForm] = useState({ name: "", phone: "", wilaya: "", address: "" });
  const [err, setErr] = useState("");
  const total = cartTotal(cart);

  useEffect(() => { if (!open && step === "done") setStep("cart"); }, [open, step]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name.trim().length < 3) return setErr("Please enter your full name.");
    if (!/^0[5-7]\d{8}$/.test(form.phone.replace(/\s/g, ""))) return setErr("Enter a valid phone number (e.g. 0555 12 34 56).");
    if (!form.wilaya) return setErr("Please select your wilaya.");
    if (form.address.trim().length < 5) return setErr("Please enter your delivery address.");
    setErr(""); clear(); setStep("done"); setForm({ name: "", phone: "", wilaya: "", address: "" });
  };

  const field = "w-full border border-input bg-transparent px-3 py-3 text-sm outline-none transition-colors focus:border-gold";

  return (
    <>
      <div onClick={onClose} className={`fixed inset-0 z-50 bg-overlay/50 transition-opacity duration-500 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`} />
      <aside className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-card shadow-2xl transition-transform duration-500 ease-out ${open ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex items-center justify-between border-b px-6 py-5">
          <h3 className="text-2xl">{step === "checkout" ? "Paiement à la livraison" : "Your Bag"}</h3>
          <button onClick={onClose} aria-label="Close cart"><X className="h-5 w-5" /></button>
        </div>

        {step === "done" ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <div className="grid h-16 w-16 place-items-center rounded-full bg-gold text-accent-foreground"><Check /></div>
            <h4 className="mt-6 text-3xl">Merci !</h4>
            <p className="mt-3 text-sm text-muted-foreground">Your order has been received. We'll call you shortly to confirm delivery.</p>
            <button onClick={onClose} className="btn-dark eyebrow mt-8 px-8 py-3">Continue Shopping</button>
          </div>
        ) : cart.length === 0 ? (
          <div className="flex flex-1 items-center justify-center p-8 font-serif text-xl italic text-muted-foreground">Your bag is empty.</div>
        ) : step === "cart" ? (
          <>
            <ul className="flex-1 divide-y overflow-y-auto px-6">
              {cart.map((i) => {
                const p = PRODUCTS.find((x) => x.id === i.id)!;
                return (
                  <li key={i.id} className="flex gap-4 py-5">
                    <img src={p.image} alt={p.name} className="h-24 w-20 shrink-0 bg-card object-contain" />
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex justify-between gap-2">
                        <p className="truncate font-serif text-lg">{p.name}</p>
                        <button onClick={() => remove(i.id)} aria-label="Remove" className="text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
                      </div>
                      <p className="text-xs text-muted-foreground">{formatDA(p.price)}</p>
                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-center border">
                          <button onClick={() => setQty(i.id, -1)} className="p-2 hover:text-gold" aria-label="Decrease"><Minus className="h-3 w-3" /></button>
                          <span className="w-8 text-center text-sm">{i.qty}</span>
                          <button onClick={() => setQty(i.id, 1)} className="p-2 hover:text-gold" aria-label="Increase"><Plus className="h-3 w-3" /></button>
                        </div>
                        <span className="text-sm font-medium">{formatDA(p.price * i.qty)}</span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="border-t p-6">
              <div className="flex justify-between font-serif text-2xl"><span>Total</span><span className="text-gold">{formatDA(total)}</span></div>
              <button onClick={() => setStep("checkout")} className="btn-gold eyebrow mt-5 w-full py-4">Checkout — Cash on Delivery</button>
            </div>
          </>
        ) : (
          <form onSubmit={submit} className="flex flex-1 flex-col overflow-y-auto p-6">
            <div className="space-y-4">
              <input className={field} placeholder="Full Name / Nom complet" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <input className={field} placeholder="Phone Number / Téléphone" inputMode="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              <select className={field} value={form.wilaya} onChange={(e) => setForm({ ...form, wilaya: e.target.value })}>
                <option value="">Select Wilaya</option>
                {WILAYAS.map((w, idx) => <option key={w} value={w}>{String(idx + 1).padStart(2, "0")} — {w}</option>)}
              </select>
              <textarea className={field} rows={3} placeholder="Delivery Address / Adresse" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
              {err && <p className="text-sm text-destructive">{err}</p>}
            </div>
            <div className="mt-auto pt-6">
              <div className="flex justify-between font-serif text-2xl"><span>Total</span><span className="text-gold">{formatDA(total)}</span></div>
              <p className="mt-1 text-xs text-muted-foreground">Pay in cash when your order arrives.</p>
              <button type="submit" className="btn-gold eyebrow mt-5 w-full py-4">Confirm Order</button>
              <button type="button" onClick={() => setStep("cart")} className="eyebrow mt-3 w-full py-2 text-muted-foreground hover:text-foreground">← Back to bag</button>
            </div>
          </form>
        )}
      </aside>
    </>
  );
}
