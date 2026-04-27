import { useState, useEffect, useRef } from "react";

const LIME = "#D6FF00";
const DARK = "#0D0D0D";
const CARD = "#141414";
const BORDER = "#242424";
const RED = "#FF4444";

const fonts = `@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600&display=swap');`;

const globalStyles = `
* { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body { background: ${DARK}; font-family: 'DM Sans', sans-serif; color: #fff; }
input, select, button { font-family: 'DM Sans', sans-serif; }
input[type=range] { -webkit-appearance: none; appearance: none; width: 100%; height: 3px; background: ${BORDER}; border-radius: 2px; outline: none; cursor: pointer; }
input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; width: 18px; height: 18px; background: ${LIME}; border-radius: 50%; cursor: pointer; }
input[type=number]::-webkit-inner-spin-button { -webkit-appearance: none; }
::selection { background: ${LIME}; color: ${DARK}; }
::-webkit-scrollbar { width: 3px; }
::-webkit-scrollbar-thumb { background: #333; }
@keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
@keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.5; } }
.au { animation: fadeUp 0.4s ease forwards; }
.hiw-grid { grid-template-columns: repeat(2, 1fr); }
@media (min-width: 600px) { .hiw-grid { grid-template-columns: repeat(4, 1fr); } }
`;

// ─── DATA: calories (c) + protein grams (p) ─────────────────────────────────
const CHAINS = {
  "McDonald's": { emoji: "🍟", items: [
    { n: "Big Mac", c: 508, p: 25 }, { n: "Quarter Pounder with Cheese", c: 530, p: 30 },
    { n: "McChicken", c: 394, p: 17 }, { n: "Crispy Chicken Deluxe", c: 560, p: 27 },
    { n: "Cheeseburger", c: 301, p: 16 }, { n: "Double Quarter Pounder", c: 720, p: 46 },
    { n: "Filet-O-Fish", c: 381, p: 16 }, { n: "Large Fries", c: 444, p: 6 },
    { n: "Medium Fries", c: 337, p: 5 }, { n: "Small Fries", c: 230, p: 3 },
    { n: "6pc McNuggets", c: 259, p: 14 }, { n: "10pc McNuggets", c: 432, p: 24 },
    { n: "McFlurry (Oreo)", c: 380, p: 9 }, { n: "Soft Serve Cone", c: 140, p: 4 },
    { n: "Hash Brown", c: 150, p: 2 }, { n: "Egg McMuffin", c: 292, p: 17 },
    { n: "Big Breakfast", c: 740, p: 27 }, { n: "Large Coca-Cola", c: 310, p: 0 },
  ]},
  KFC: { emoji: "🍗", items: [
    { n: "Original Recipe Burger", c: 440, p: 24 }, { n: "Zinger Burger", c: 490, p: 25 },
    { n: "Zinger Tower Burger", c: 680, p: 32 }, { n: "Double Tender Burger", c: 530, p: 32 },
    { n: "Original Recipe (breast)", c: 340, p: 31 }, { n: "Original Recipe (thigh)", c: 290, p: 18 },
    { n: "3pc Tenders", c: 310, p: 22 }, { n: "6pc Wicked Wings", c: 430, p: 26 },
    { n: "Regular Chips", c: 330, p: 4 }, { n: "Large Chips", c: 490, p: 6 },
    { n: "Coleslaw (large)", c: 290, p: 2 }, { n: "Potato & Gravy (large)", c: 200, p: 3 },
    { n: "Regular Popcorn Chicken", c: 300, p: 16 }, { n: "Go Bucket", c: 710, p: 33 },
    { n: "Corn Cob", c: 110, p: 3 }, { n: "Pepsi (large)", c: 280, p: 0 },
  ]},
  "Hungry Jack's": { emoji: "🍔", items: [
    { n: "Whopper", c: 672, p: 28 }, { n: "Whopper with Cheese", c: 736, p: 33 },
    { n: "Double Whopper", c: 876, p: 48 }, { n: "Double Whopper with Cheese", c: 940, p: 53 },
    { n: "Bacon Deluxe", c: 560, p: 29 }, { n: "Chicken Royale", c: 480, p: 22 },
    { n: "Spicy Chicken Royale", c: 510, p: 22 }, { n: "Angus Mushroom Swiss", c: 690, p: 38 },
    { n: "Cheeseburger", c: 310, p: 17 }, { n: "Double Cheeseburger", c: 450, p: 26 },
    { n: "Regular Onion Rings", c: 290, p: 4 }, { n: "Large Chips", c: 420, p: 5 },
    { n: "Thick Shake (chocolate)", c: 620, p: 13 }, { n: "Frozen Coke (large)", c: 250, p: 0 },
  ]},
  Subway: { emoji: "🥖", items: [
    { n: '6" Chicken Teriyaki', c: 330, p: 25 }, { n: 'Footlong Chicken Teriyaki', c: 660, p: 50 },
    { n: '6" Subway Club', c: 310, p: 22 }, { n: '6" Steak & Cheese', c: 380, p: 26 },
    { n: '6" Italian B.M.T.', c: 430, p: 22 }, { n: '6" Meatball Marinara', c: 480, p: 21 },
    { n: '6" Tuna', c: 410, p: 20 }, { n: '6" Veggie Delite', c: 230, p: 9 },
    { n: '6" Rotisserie Chicken', c: 300, p: 27 }, { n: '6" Turkey Breast', c: 270, p: 18 },
    { n: "Footlong Meatball Marinara", c: 960, p: 42 }, { n: "Chips (regular)", c: 210, p: 2 },
    { n: "Cookie", c: 220, p: 2 },
  ]},
  "Guzman y Gomez": { emoji: "🌮", items: [
    { n: "Chicken Burrito", c: 640, p: 44 }, { n: "Beef Burrito", c: 720, p: 42 },
    { n: "Pork Burrito", c: 680, p: 38 }, { n: "Veggie Burrito", c: 580, p: 20 },
    { n: "Chicken Bowl", c: 490, p: 40 }, { n: "Beef Bowl", c: 570, p: 38 },
    { n: "Chicken Tacos (3pc)", c: 450, p: 30 }, { n: "Beef Tacos (3pc)", c: 510, p: 28 },
    { n: "Chicken Nachos", c: 730, p: 36 }, { n: "Beef Nachos", c: 810, p: 34 },
    { n: "Chips (regular)", c: 320, p: 5 }, { n: "Churros (3pc)", c: 290, p: 4 },
    { n: "Side Guacamole", c: 130, p: 2 },
  ]},
  "Domino's": { emoji: "🍕", items: [
    { n: "Ham & Cheese (2 slices)", c: 380, p: 18 }, { n: "Margherita (2 slices)", c: 420, p: 17 },
    { n: "Pepperoni (2 slices)", c: 480, p: 20 }, { n: "BBQ Meat Lovers (2 slices)", c: 560, p: 26 },
    { n: "Chicken Supreme (2 slices)", c: 490, p: 24 }, { n: "Value Pizza (whole)", c: 1520, p: 72 },
    { n: "Classic Pizza (whole)", c: 1840, p: 84 }, { n: "Premium Pizza (whole)", c: 2100, p: 96 },
    { n: "Garlic Bread (4pc)", c: 390, p: 9 }, { n: "Cheesy Garlic Bread (4pc)", c: 480, p: 15 },
    { n: "Chicken Kickers (6pc)", c: 350, p: 22 }, { n: "Potato Wedges", c: 390, p: 5 },
    { n: "Choc Lava Cake", c: 350, p: 5 },
  ]},
  "Nando's": { emoji: "🔥", items: [
    { n: "1/4 Chicken (breast)", c: 270, p: 43 }, { n: "1/4 Chicken (leg)", c: 330, p: 34 },
    { n: "1/2 Chicken", c: 590, p: 77 }, { n: "Whole Chicken", c: 1180, p: 154 },
    { n: "Chicken Burger", c: 490, p: 35 }, { n: "Double Chicken Burger", c: 710, p: 58 },
    { n: "Chicken Wrap", c: 440, p: 32 }, { n: "Fino Strips (3pc)", c: 300, p: 30 },
    { n: "Regular Chips", c: 350, p: 4 }, { n: "Large Chips", c: 530, p: 6 },
    { n: "Coleslaw (regular)", c: 180, p: 2 }, { n: "Corn on the Cob", c: 120, p: 3 },
  ]},
  Oporto: { emoji: "🍖", items: [
    { n: "Original Bondi Burger", c: 490, p: 26 }, { n: "Double Bondi Burger", c: 710, p: 44 },
    { n: "Crispy Chicken Burger", c: 540, p: 28 }, { n: "Grilled Chicken Burger", c: 430, p: 32 },
    { n: "Flame Grilled Chicken Roll", c: 370, p: 26 }, { n: "1/4 Chicken", c: 310, p: 38 },
    { n: "1/2 Chicken", c: 620, p: 76 }, { n: "3pc Tenders", c: 290, p: 20 },
    { n: "6pc Tenders", c: 580, p: 40 }, { n: "Regular Chips", c: 340, p: 4 },
    { n: "Large Chips", c: 510, p: 6 }, { n: "Regular Rings", c: 300, p: 4 },
  ]},
  Zambrero: { emoji: "🌯", items: [
    { n: "Chicken Classic Burrito", c: 483, p: 26 }, { n: "Beef Classic Burrito", c: 683, p: 32 },
    { n: "Chicken Classic Small Burrito", c: 494, p: 23 }, { n: "Beef Classic Small Burrito", c: 471, p: 22 },
    { n: "Chicken Classic Bowl", c: 483, p: 27 }, { n: "Beef Classic Bowl", c: 437, p: 25 },
    { n: "Vegetarian Classic Bowl", c: 587, p: 16 }, { n: "Chicken Signature Burrito", c: 894, p: 42 },
    { n: "Beef Signature Burrito", c: 848, p: 40 }, { n: "Chicken Small Signature Burrito", c: 663, p: 30 },
    { n: "Chicken Signature Bowl", c: 648, p: 34 }, { n: "Chicken Small Signature Bowl", c: 474, p: 24 },
    { n: "Chicken Big Signature Burrito", c: 1160, p: 60 }, { n: "Chicken Nachos", c: 865, p: 40 },
    { n: "Beef Nachos", c: 796, p: 37 }, { n: "Chicken Small Nachos", c: 537, p: 25 },
    { n: "Chicken Quesadilla", c: 512, p: 31 }, { n: "Beef Quesadilla", c: 466, p: 29 },
    { n: "Chicken Toasted Burrito", c: 797, p: 38 }, { n: "Chicken Small Toasted Burrito", c: 567, p: 28 },
    { n: "Chicken Hard Taco (1pc)", c: 212, p: 12 }, { n: "Beef Hard Taco (1pc)", c: 189, p: 11 },
    { n: "Chicken Dos Capas (1pc)", c: 281, p: 14 }, { n: "Beef Dos Capas (1pc)", c: 258, p: 13 },
    { n: "Guacamole (side)", c: 84, p: 1 }, { n: "Chips & Zam Spice", c: 334, p: 5 },
    { n: "Chips & Guacamole", c: 419, p: 6 },
  ]},
};

// Flat index for URL parsing: chain-shortcode + item-index
const CHAIN_CODES = Object.keys(CHAINS).reduce((acc, name, i) => {
  acc[name] = i.toString(36);
  acc[i.toString(36)] = name;
  return acc;
}, {});

function calcTDEE({ age, gender, weightKg, heightCm, activity }) {
  const a = +age, w = +weightKg, h = +heightCm;
  if (!a || !w || !h) return 0;
  const bmr = gender === "male" ? 10*w + 6.25*h - 5*a + 5 : 10*w + 6.25*h - 5*a - 161;
  const mult = { sedentary:1.2, light:1.375, moderate:1.55, active:1.725, very:1.9 };
  return Math.round(bmr * (mult[activity] || 1.375));
}

// ─── MEAL SUGGESTIONS based on remaining cal + protein ──────────────────────
function getMealSuggestions(remainingCal, remainingProtein) {
  if (remainingCal < 300) return [];

  const base = [
    { n: "200g grilled chicken breast + 1 cup cooked rice + side salad", c: 520, p: 50 },
    { n: "200g Greek yoghurt + 1 cup berries + 1 tsp honey + 20g almonds", c: 340, p: 22 },
    { n: "2 eggs + 2 slices wholegrain toast + ½ avocado", c: 420, p: 22 },
    { n: "1 scoop whey + 1 banana + 2 slices toast with 1 tbsp peanut butter", c: 480, p: 38 },
    { n: "1 can tuna (95g) + 1 cup cooked rice + 1.5 cups veg stir fry", c: 560, p: 42 },
    { n: "150g lean steak + 1 medium sweet potato + 1 cup greens", c: 620, p: 48 },
    { n: "180g salmon + 1 cup cooked quinoa + 1.5 cups broccoli", c: 580, p: 42 },
    { n: "150g grilled chicken + wholegrain wrap + side salad", c: 480, p: 38 },
    { n: "½ cup oats + 1 scoop whey + 1 cup berries", c: 380, p: 32 },
    { n: "250g cottage cheese + ½ cup pineapple + 4 rice crackers", c: 340, p: 30 },
  ];

  // Sort by protein-per-cal efficiency if protein is the priority, else by fit
  const proteinHeavy = remainingProtein > 40;

  return base
    .filter(m => m.c <= remainingCal + 50)
    .sort((a, b) => {
      if (proteinHeavy) return (b.p / b.c) - (a.p / a.c);
      return Math.abs(remainingCal / 2 - a.c) - Math.abs(remainingCal / 2 - b.c);
    })
    .slice(0, 3);
}

// ─── URL STATE ────────────────────────────────────────────────────────────────
function encodeOrder(order) {
  if (!order.length) return "";
  return order.map(o => {
    const chainCode = CHAIN_CODES[o.chain];
    const itemIdx = CHAINS[o.chain].items.findIndex(i => i.n === o.n);
    return `${chainCode}${itemIdx.toString(36)}${o.qty > 1 ? "x" + o.qty : ""}`;
  }).join("-");
}

function decodeOrder(str) {
  if (!str) return [];
  try {
    return str.split("-").map(token => {
      const chainCode = token[0];
      const chain = CHAIN_CODES[chainCode];
      if (!chain) return null;
      const rest = token.slice(1);
      const [idxPart, qtyPart] = rest.split("x");
      const idx = parseInt(idxPart, 36);
      const item = CHAINS[chain].items[idx];
      if (!item) return null;
      return { ...item, chain, qty: qtyPart ? +qtyPart : 1 };
    }).filter(Boolean);
  } catch (_) { return []; }
}

// ─── STYLES ───────────────────────────────────────────────────────────────────
const inp = { width:"100%", background:"#0a0a0a", border:`1px solid ${BORDER}`, borderRadius:6, padding:"11px 14px", color:"#fff", fontSize:15, outline:"none", transition:"border-color 0.2s" };
const lbl = { display:"block", fontSize:11, fontWeight:500, color:"#888", textTransform:"uppercase", letterSpacing:1.2, marginBottom:7 };

function Section({ num, title, children }) {
  return (
    <div style={{ marginBottom:4 }}>
      <div style={{ display:"flex", alignItems:"baseline", gap:12, padding:"28px 0 16px", borderTop:`1px solid ${BORDER}` }}>
        <span style={{ fontFamily:"'Bebas Neue', sans-serif", fontSize:13, color:LIME, letterSpacing:2 }}>STEP {num}</span>
        <span style={{ fontFamily:"'Bebas Neue', sans-serif", fontSize:26, letterSpacing:1 }}>{title}</span>
      </div>
      {children}
    </div>
  );
}

function QtyBtn({ onClick, children }) {
  return (
    <button onClick={onClick} style={{ width:30, height:30, borderRadius:6, background:`${LIME}15`, border:`1px solid ${LIME}35`, color:LIME, fontSize:18, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, lineHeight:1 }}>
      {children}
    </button>
  );
}

// Storage keys
const STORAGE_KEY = "dspt_calc_v1";

export default function App() {
  const [unlocked, setUnlocked] = useState(false);
  const [email, setEmail] = useState("");
  const [emailErr, setEmailErr] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({ age:"", gender:"male", weightKg:"", heightCm:"", activity:"moderate" });
  const [goal, setGoal] = useState("lose");
  const [manualTarget, setManualTarget] = useState(null);
  const [chain, setChain] = useState("McDonald's");
  const [order, setOrder] = useState([]);
  const [showWelcomeBack, setShowWelcomeBack] = useState(false);
  const [copied, setCopied] = useState(false);

  const hydrated = useRef(false);

  // ── HYDRATE from localStorage + URL on mount ───────────────────────────────
  useEffect(() => {
    if (hydrated.current) return;
    hydrated.current = true;

    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      if (saved.unlocked) {
        setUnlocked(true);
        if (saved.email) setEmail(saved.email);
        if (saved.form) setForm(saved.form);
        if (saved.goal) setGoal(saved.goal);
        if (saved.manualTarget !== undefined) setManualTarget(saved.manualTarget);
        setShowWelcomeBack(true);
        setTimeout(() => setShowWelcomeBack(false), 4000);
      }
    } catch (_) {}

    // URL shared order
    try {
      const params = new URLSearchParams(window.location.search);
      const orderParam = params.get("o");
      if (orderParam) {
        const decoded = decodeOrder(orderParam);
        if (decoded.length) {
          setOrder(decoded);
          setChain(decoded[0].chain);
          // If someone lands on a shared link, unlock immediately (they're just viewing)
          setUnlocked(true);
        }
      }
    } catch (_) {}
  }, []);

  // ── PERSIST to localStorage when things change ─────────────────────────────
  useEffect(() => {
    if (!unlocked) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        unlocked, email, form, goal, manualTarget,
      }));
    } catch (_) {}
  }, [unlocked, email, form, goal, manualTarget]);

  const tdee = calcTDEE(form);
  const goalOffset = goal === "lose" ? -500 : goal === "build" ? 500 : 0;
  const baseTarget = tdee > 0 ? tdee + goalOffset : 0;
  const target = manualTarget !== null ? manualTarget : baseTarget;

  // Protein target: 1.6g/kg bodyweight (good default for general population)
  const proteinTarget = form.weightKg ? Math.round(+form.weightKg * 1.6) : 0;

  const mealTotal = order.reduce((s,i) => s + i.c * i.qty, 0);
  const mealProtein = order.reduce((s,i) => s + (i.p || 0) * i.qty, 0);
  const remaining = target - mealTotal;
  const proteinRemaining = proteinTarget - mealProtein;
  const over = mealTotal > target;
  const pct = target > 0 ? Math.min((mealTotal/target)*100, 100) : 0;
  const proteinPct = proteinTarget > 0 ? Math.min((mealProtein/proteinTarget)*100, 100) : 0;

  const suggestions = (remaining > 300 && order.length > 0)
    ? getMealSuggestions(remaining, proteinRemaining)
    : [];

  const setF = (k,v) => { setForm(f => ({...f,[k]:v})); setManualTarget(null); };
  const fo = e => e.target.style.borderColor = LIME;
  const fb = e => e.target.style.borderColor = BORDER;

  const addItem = item => setOrder(prev => {
    const ex = prev.find(i => i.n === item.n && i.chain === chain);
    if (ex) return prev.map(i => (i.n === item.n && i.chain === chain) ? {...i, qty:i.qty+1} : i);
    return [...prev, {...item, chain, qty:1}];
  });
  const removeItem = (n, c) => setOrder(prev => {
    const ex = prev.find(i => i.n === n && i.chain === c);
    if (!ex) return prev;
    if (ex.qty === 1) return prev.filter(i => !(i.n === n && i.chain === c));
    return prev.map(i => (i.n === n && i.chain === c) ? {...i, qty:i.qty-1} : i);
  });

  const clearAll = () => {
    if (!window.confirm("Clear all your saved stats and order?")) return;
    localStorage.removeItem(STORAGE_KEY);
    setForm({ age:"", gender:"male", weightKg:"", heightCm:"", activity:"moderate" });
    setGoal("lose"); setManualTarget(null); setOrder([]);
    setEmail(""); setUnlocked(false);
    window.history.replaceState({}, "", window.location.pathname);
  };

  const shareOrder = async () => {
    const encoded = encodeOrder(order);
    const url = `${window.location.origin}${window.location.pathname}?o=${encoded}`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: "My takeaway damage",
          text: `${mealTotal} cal · ${mealProtein}g protein — check yours with Dean Sweet's calculator`,
          url,
        });
      } else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    } catch (_) {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleUnlock = async () => {
    if (!email || !/\S+@\S+\.\S+/.test(email)) { setEmailErr("Enter a valid email to unlock."); return; }
    setEmailErr(""); setSubmitting(true);
    try {
      await fetch("https://hook.us2.make.com/b8nnnfbkmxales6qfvh1rplsqgljcb3o", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({ email, source:"calorie-calculator", list:"awlist7108441" }),
      });
    } catch(_) {}
    setSubmitting(false); setUnlocked(true);
  };

  return (
    <>
      <style>{fonts + globalStyles}</style>
      <div style={{ minHeight:"100vh", background:DARK, paddingBottom:80 }}>

        {/* WELCOME BACK BANNER */}
        {showWelcomeBack && (
          <div style={{ background:LIME, color:DARK, padding:"10px 20px", textAlign:"center", fontSize:14, fontWeight:500 }}>
            Welcome back. Your stats are loaded.
          </div>
        )}

        {/* HERO */}
        <div style={{ maxWidth:680, margin:"0 auto", padding:"60px 24px 0", textAlign:"center" }}>
          <div style={{ display:"inline-block", fontSize:11, fontWeight:600, letterSpacing:2, color:LIME, textTransform:"uppercase", border:`1px solid ${LIME}30`, borderRadius:4, padding:"4px 12px", marginBottom:24 }}>
            DEAN SWEET PT
          </div>
          <h1 style={{ fontFamily:"'Bebas Neue', sans-serif", fontSize:"clamp(44px,9vw,76px)", lineHeight:0.95, letterSpacing:1, marginBottom:20 }}>
            FIND OUT EXACTLY HOW YOUR<br />
            <span style={{ color:LIME }}>TAKEAWAY FITS</span> YOUR DAY.
          </h1>
          <p style={{ fontSize:17, color:"#aaa", lineHeight:1.6, maxWidth:460, margin:"0 auto 20px" }}>
            You pick the order. The calculator handles the math. No guilt. No guesswork. Just your actual number.
          </p>
          <div className="hiw-grid" style={{ display:"grid", gap:1, background:BORDER, borderRadius:10, overflow:"hidden", margin:"32px 0", textAlign:"left" }}>
            {[["01","Set your goal","Fat loss, maintain, or build"],["02","Enter your stats","We calculate your daily target"],["03","Build your order","Pick what you'd actually order"],["04","See the breakdown","Cal, protein, what's left."]].map(([n,t,d]) => (
              <div key={n} style={{ background:CARD, padding:"18px 14px" }}>
                <div style={{ fontFamily:"'Bebas Neue', sans-serif", fontSize:26, color:LIME, lineHeight:1 }}>{n}</div>
                <div style={{ fontSize:13, fontWeight:500, marginTop:5, marginBottom:3 }}>{t}</div>
                <div style={{ fontSize:12, color:"#888", lineHeight:1.4 }}>{d}</div>
              </div>
            ))}
          </div>
        </div>

        {/* EMAIL GATE */}
        {!unlocked ? (
          <div style={{ maxWidth:480, margin:"0 auto", padding:"0 24px 80px" }} className="au">
            <div style={{ background:CARD, border:`1px solid ${BORDER}`, borderRadius:12, padding:28 }}>
              <div style={{ fontFamily:"'Bebas Neue', sans-serif", fontSize:22, letterSpacing:1, marginBottom:6 }}>UNLOCK THE CALCULATOR</div>
              <p style={{ fontSize:14, color:"#aaa", marginBottom:20, lineHeight:1.5 }}>Free. No spam. Unsubscribe any time.</p>
              <input style={inp} type="email" placeholder="your@email.com" value={email}
                onChange={e => { setEmail(e.target.value); setEmailErr(""); }}
                onFocus={fo} onBlur={fb}
                onKeyDown={e => e.key==="Enter" && handleUnlock()} />
              {emailErr && <div style={{ fontSize:13, color:RED, marginTop:6 }}>{emailErr}</div>}
              <button onClick={handleUnlock} disabled={submitting} style={{ width:"100%", marginTop:12, background:LIME, border:"none", borderRadius:8, padding:"15px", fontFamily:"'Bebas Neue', sans-serif", fontSize:20, letterSpacing:2, color:DARK, cursor:"pointer", opacity:submitting?0.6:1 }}>
                {submitting ? "UNLOCKING..." : "UNLOCK FREE →"}
              </button>
            </div>
          </div>
        ) : (

        <div style={{ maxWidth:680, margin:"0 auto", padding:"0 24px 60px" }} className="au">

          {/* STEP 1 — GOAL */}
          <Section num="1" title="YOUR GOAL">
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10 }}>
              {[{k:"lose",label:"Fat Loss",sub:"−500 cal"},{k:"maintain",label:"Maintain",sub:"±0 cal"},{k:"build",label:"Build",sub:"+500 cal"}].map(({k,label,sub}) => (
                <button key={k} onClick={() => setGoal(k)} style={{ padding:"14px 10px", borderRadius:8, cursor:"pointer", border:`1px solid ${goal===k?LIME:BORDER}`, background:goal===k?`${LIME}12`:"#0a0a0a", color:goal===k?"#fff":"#aaa", transition:"all 0.15s" }}>
                  <div style={{ fontWeight:500, fontSize:14 }}>{label}</div>
                  <div style={{ fontSize:12, color:goal===k?LIME:"#777", marginTop:2 }}>{sub}</div>
                </button>
              ))}
            </div>
          </Section>

          {/* STEP 2 — STATS */}
          <Section num="2" title="YOUR STATS">
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:14 }}>
              <div>
                <label style={lbl}>Sex</label>
                <div style={{ display:"flex", gap:8 }}>
                  {["male","female"].map(g => (
                    <button key={g} onClick={() => setF("gender",g)} style={{ flex:1, padding:"11px 8px", borderRadius:6, border:`1px solid ${form.gender===g?LIME:BORDER}`, background:form.gender===g?`${LIME}12`:"#0a0a0a", color:form.gender===g?"#fff":"#aaa", fontSize:14, fontWeight:500, cursor:"pointer", transition:"all 0.15s" }}>
                      {g.charAt(0).toUpperCase()+g.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label style={lbl}>Age</label>
                <input style={inp} type="number" placeholder="e.g. 35" value={form.age} onChange={e=>setF("age",e.target.value)} onFocus={fo} onBlur={fb}/>
              </div>
              <div>
                <label style={lbl}>Weight (kg)</label>
                <input style={inp} type="number" placeholder="e.g. 85" value={form.weightKg} onChange={e=>setF("weightKg",e.target.value)} onFocus={fo} onBlur={fb}/>
              </div>
              <div>
                <label style={lbl}>Height (cm)</label>
                <input style={inp} type="number" placeholder="e.g. 175" value={form.heightCm} onChange={e=>setF("heightCm",e.target.value)} onFocus={fo} onBlur={fb}/>
              </div>
            </div>
            <div style={{ marginBottom:14 }}>
              <label style={lbl}>Activity Level</label>
              <select style={{ ...inp, appearance:"none", cursor:"pointer" }} value={form.activity} onChange={e=>setF("activity",e.target.value)} onFocus={fo} onBlur={fb}>
                <option value="sedentary">Sedentary — desk job, no exercise</option>
                <option value="light">Lightly active — 1–3x/week</option>
                <option value="moderate">Moderately active — 3–5x/week</option>
                <option value="active">Very active — 6–7x/week</option>
                <option value="very">Extremely active — physical job + training</option>
              </select>
            </div>

            {/* Calorie target */}
            {tdee > 0 && (
              <div style={{ background:"#0a0a0a", border:`1px solid ${BORDER}`, borderRadius:8, padding:"16px 18px" }}>
                <div style={{ display:"flex", gap:0, marginBottom:16 }}>
                  {[["Maintenance",tdee],[goal==="lose"?"Fat Loss":goal==="build"?"Build":"Maintain",tdee+goalOffset]].map(([label,val],i,arr) => (
                    <div key={label} style={{ flex:1, textAlign:i===0?"left":"right" }}>
                      <div style={{ fontSize:11, color:"#888", marginBottom:3 }}>{label}</div>
                      <div style={{ fontFamily:"'Bebas Neue', sans-serif", fontSize:i===arr.length-1?28:20, color:i===arr.length-1?LIME:"#aaa" }}>{val.toLocaleString()}</div>
                    </div>
                  ))}
                </div>

                {/* Protein target display */}
                {proteinTarget > 0 && (
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 0", borderTop:`1px solid ${BORDER}`, borderBottom:`1px solid ${BORDER}`, marginBottom:14 }}>
                    <div>
                      <div style={{ fontSize:11, color:"#888", textTransform:"uppercase", letterSpacing:1 }}>Daily Protein Target</div>
                      <div style={{ fontSize:11, color:"#666", marginTop:2 }}>1.6g × bodyweight</div>
                    </div>
                    <div style={{ fontFamily:"'Bebas Neue', sans-serif", fontSize:24, color:LIME }}>
                      {proteinTarget}g
                    </div>
                  </div>
                )}

                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8, alignItems:"center" }}>
                  <label style={{ ...lbl, marginBottom:0 }}>— or set manually —</label>
                  {manualTarget!==null && <button onClick={()=>setManualTarget(null)} style={{ fontSize:11, color:LIME, background:"none", border:"none", cursor:"pointer" }}>Reset</button>}
                </div>
                <input type="range" min={Math.max(1000,baseTarget-700)} max={baseTarget+700} step={50} value={manualTarget!==null?manualTarget:baseTarget} onChange={e=>setManualTarget(+e.target.value)} />
                <div style={{ textAlign:"center", fontSize:13, color:"#aaa", marginTop:8 }}>
                  Calorie target: <span style={{ color:"#fff", fontWeight:600 }}>{target.toLocaleString()} cal/day</span>
                  {manualTarget!==null && <span style={{ color:LIME }}> (manual)</span>}
                </div>
              </div>
            )}
          </Section>

          {/* STEP 3 — FAST FOOD */}
          <Section num="3" title="BUILD YOUR ORDER">
            <p style={{ fontSize:14, color:"#aaa", marginBottom:16 }}>Pick what you'd actually order. No judgment.</p>
            <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginBottom:14 }}>
              {Object.entries(CHAINS).map(([name,{emoji}]) => (
                <button key={name} onClick={()=>setChain(name)} style={{ padding:"7px 14px", borderRadius:6, cursor:"pointer", fontSize:13, border:`1px solid ${chain===name?LIME:BORDER}`, background:chain===name?`${LIME}12`:"#0a0a0a", color:chain===name?"#fff":"#aaa", transition:"all 0.15s", fontWeight:500 }}>
                  {emoji} {name}
                </button>
              ))}
            </div>
            <div style={{ background:"#0a0a0a", border:`1px solid ${BORDER}`, borderRadius:8, maxHeight:360, overflowY:"auto", padding:"0 4px" }}>
              {CHAINS[chain].items.map((item,idx) => {
                const inOrder = order.find(i => i.n === item.n && i.chain === chain);
                return (
                  <div key={item.n} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"10px 14px", borderBottom:idx<CHAINS[chain].items.length-1?`1px solid ${BORDER}`:"none" }}>
                    <div style={{ flex:1, paddingRight:10 }}>
                      <div style={{ fontSize:14 }}>{item.n}</div>
                      <div style={{ fontSize:12, color:"#888", marginTop:2 }}>
                        {item.c} cal · <span style={{ color: item.p >= 25 ? LIME : "#888" }}>{item.p}g protein</span>
                      </div>
                    </div>
                    <div style={{ display:"flex", alignItems:"center", gap:6, flexShrink:0 }}>
                      {inOrder ? (
                        <>
                          <QtyBtn onClick={()=>removeItem(item.n, chain)}>−</QtyBtn>
                          <span style={{ fontFamily:"'Bebas Neue', sans-serif", fontSize:20, color:LIME, minWidth:20, textAlign:"center" }}>{inOrder.qty}</span>
                          <QtyBtn onClick={()=>addItem(item)}>+</QtyBtn>
                        </>
                      ) : (
                        <QtyBtn onClick={()=>addItem(item)}>+</QtyBtn>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </Section>

          {/* STEP 4 — BREAKDOWN */}
          <Section num="4" title="YOUR BREAKDOWN">
            {target===0 ? (
              <p style={{ fontSize:14, color:"#aaa" }}>Fill in your stats above to see your breakdown.</p>
            ) : (
              <>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, marginBottom:14 }}>
                  {[
                    { label:"Cal Budget", val:target.toLocaleString(), hi:false, red:false },
                    { label:"Meal Total", val:mealTotal.toLocaleString(), hi:false, red:over },
                    { label:over?"Cal Over":"Cal Left", val:Math.abs(remaining).toLocaleString(), hi:true, red:over },
                  ].map(({label,val,hi,red}) => (
                    <div key={label} style={{ background:"#0a0a0a", border:`1px solid ${hi?(red?RED+"40":LIME+"40"):BORDER}`, borderRadius:8, padding:"16px 14px", textAlign:"center" }}>
                      <div style={{ fontFamily:"'Bebas Neue', sans-serif", fontSize:36, lineHeight:1, color:hi?(red?RED:LIME):(red?RED:"#fff") }}>{val}</div>
                      <div style={{ fontSize:11, color:"#888", marginTop:4, textTransform:"uppercase", letterSpacing:1 }}>{label}</div>
                    </div>
                  ))}
                </div>

                {/* Calorie progress bar */}
                <div style={{ marginBottom:20 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, color:"#888", marginBottom:5 }}>
                    <span style={{ textTransform:"uppercase", letterSpacing:1, fontWeight:500 }}>Calories</span>
                    <span style={{ color:over?RED:LIME }}>{Math.round(pct)}% of budget</span>
                  </div>
                  <div style={{ height:6, background:BORDER, borderRadius:3, overflow:"hidden" }}>
                    <div style={{ width:`${pct}%`, height:"100%", background:over?RED:LIME, borderRadius:3, transition:"width 0.4s ease, background 0.3s" }}/>
                  </div>
                </div>

                {/* Protein progress bar */}
                {proteinTarget > 0 && (
                  <div style={{ marginBottom:20 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, color:"#888", marginBottom:5 }}>
                      <span style={{ textTransform:"uppercase", letterSpacing:1, fontWeight:500 }}>Protein</span>
                      <span style={{ color: proteinPct >= 50 ? LIME : "#888" }}>
                        {mealProtein}g / {proteinTarget}g ({Math.round(proteinPct)}%)
                      </span>
                    </div>
                    <div style={{ height:6, background:BORDER, borderRadius:3, overflow:"hidden" }}>
                      <div style={{ width:`${proteinPct}%`, height:"100%", background:LIME, borderRadius:3, transition:"width 0.4s ease" }}/>
                    </div>
                    <div style={{ fontSize:12, color: proteinRemaining > 0 ? "#aaa" : LIME, marginTop:6 }}>
                      {proteinRemaining > 0
                        ? `Need ${proteinRemaining}g more protein today.`
                        : `Protein target hit. Nice.`}
                    </div>
                  </div>
                )}

                {/* Budget stack */}
                <div style={{ background:"#0a0a0a", border:`1px solid ${BORDER}`, borderRadius:8, padding:"16px 18px", marginBottom:12, fontSize:14 }}>
                  {[
                    ["Maintenance calories", tdee.toLocaleString()],
                    goal!=="maintain" ? [goal==="lose"?"Fat loss adjustment":"Build adjustment", goalOffset>0?`+${goalOffset}`:`${goalOffset}`] : null,
                    manualTarget!==null ? ["Manual override applied", `= ${target.toLocaleString()}`] : null,
                  ].filter(Boolean).map(([l,v]) => (
                    <div key={l} style={{ display:"flex", justifyContent:"space-between", padding:"5px 0", color:"#aaa", borderBottom:`1px solid ${BORDER}` }}>
                      <span>{l}</span><span>{v}</span>
                    </div>
                  ))}
                  <div style={{ display:"flex", justifyContent:"space-between", padding:"10px 0 5px", fontWeight:500, fontSize:15 }}>
                    <span>Total budget</span><span style={{ color:LIME }}>{target.toLocaleString()} cal</span>
                  </div>
                  <div style={{ display:"flex", justifyContent:"space-between", padding:"5px 0", color:"#aaa" }}>
                    <span>Meal calories</span><span style={{ color:over?RED:"#fff" }}>−{mealTotal.toLocaleString()}</span>
                  </div>
                  <div style={{ display:"flex", justifyContent:"space-between", padding:"10px 0 4px", fontWeight:600 }}>
                    <span>Left for the rest of the day</span>
                    <span style={{ color:over?RED:LIME }}>{remaining.toLocaleString()} cal</span>
                  </div>
                </div>

                {/* Context message */}
                {mealTotal > 0 && (
                  <div style={{ border:`1px solid ${over?RED+"30":LIME+"20"}`, background:over?RED+"07":LIME+"05", borderRadius:8, padding:"14px 18px", marginBottom:12, fontSize:14, color:"#bbb", lineHeight:1.6 }}>
                    <span style={{ color:over?RED:LIME, fontWeight:600 }}>{over?"You've gone over — ":"Plenty of room — "}</span>
                    {over
                      ? `${mealTotal} cal on one meal puts you ${Math.abs(remaining)} over your ${target} cal target. One meal doesn't wreck progress. What you eat for the rest of the day does.`
                      : `${mealTotal} cal leaves you ${remaining} cal for the rest of the day. Enough room for a protein-heavy dinner and not feel like you're restricting.`
                    }
                  </div>
                )}

                {/* Meal suggestions */}
                {suggestions.length > 0 && (
                  <div style={{ background:"#0a0a0a", border:`1px solid ${LIME}25`, borderRadius:8, padding:"16px 18px", marginBottom:12 }}>
                    <div style={{ fontFamily:"'Bebas Neue', sans-serif", fontSize:16, letterSpacing:1.5, color:LIME, marginBottom:4 }}>
                      FILL THE REST OF YOUR DAY
                    </div>
                    <div style={{ fontSize:12, color:"#888", marginBottom:12 }}>
                      Ideas that fit your remaining {remaining} cal{proteinRemaining > 0 ? ` and ${proteinRemaining}g protein` : ""}
                    </div>
                    {suggestions.map((s, i) => (
                      <div key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", padding:"8px 0", borderBottom: i < suggestions.length-1 ? `1px solid ${BORDER}` : "none", gap:12 }}>
                        <div style={{ fontSize:13, color:"#ddd", lineHeight:1.4, flex:1 }}>{s.n}</div>
                        <div style={{ fontSize:12, color:"#888", flexShrink:0, textAlign:"right" }}>
                          <div>{s.c} cal</div>
                          <div style={{ color:LIME }}>{s.p}g protein</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Order summary */}
                {order.length > 0 && (
                  <div style={{ background:"#0a0a0a", border:`1px solid ${BORDER}`, borderRadius:8, padding:"14px 18px", marginBottom:12 }}>
                    <div style={{ fontSize:11, fontWeight:500, color:"#888", letterSpacing:1.2, textTransform:"uppercase", marginBottom:10 }}>Order Summary</div>
                    {order.map(item => (
                      <div key={item.chain + item.n} style={{ display:"flex", justifyContent:"space-between", fontSize:13, padding:"6px 0", color:"#aaa", borderBottom:`1px solid ${BORDER}` }}>
                        <span>
                          {item.n}{item.qty>1 && <span style={{ color:LIME }}> ×{item.qty}</span>}
                          <span style={{ color:"#666", fontSize:11, marginLeft:6 }}>{item.chain}</span>
                        </span>
                        <span style={{ textAlign:"right", whiteSpace:"nowrap" }}>
                          {(item.c*item.qty).toLocaleString()} cal
                          <span style={{ color:"#666", marginLeft:6 }}>{(item.p || 0) * item.qty}g</span>
                        </span>
                      </div>
                    ))}
                    <div style={{ display:"flex", justifyContent:"space-between", fontSize:14, fontWeight:500, paddingTop:10 }}>
                      <span>Total</span>
                      <span>
                        <span style={{ color:over?RED:LIME }}>{mealTotal.toLocaleString()} cal</span>
                        <span style={{ color:"#888", marginLeft:10 }}>{mealProtein}g protein</span>
                      </span>
                    </div>
                  </div>
                )}

                {/* SHARE BUTTON */}
                {order.length > 0 && (
                  <button onClick={shareOrder} style={{
                    width:"100%", background:"transparent", border:`1px solid ${LIME}50`,
                    borderRadius:8, padding:"13px", color:LIME, fontSize:14, fontWeight:500,
                    cursor:"pointer", marginBottom:16, transition:"all 0.15s",
                    display:"flex", alignItems:"center", justifyContent:"center", gap:8,
                  }}>
                    {copied ? "✓ LINK COPIED" : "📋 SHARE THIS ORDER"}
                  </button>
                )}
              </>
            )}
          </Section>

          {/* CTA */}
          <div style={{ background:CARD, border:`1px solid ${LIME}20`, borderRadius:12, padding:28, textAlign:"center", marginTop:8 }}>
            <div style={{ fontFamily:"'Bebas Neue', sans-serif", fontSize:28, letterSpacing:1, marginBottom:10, lineHeight:1.1 }}>
              WANT A PLAN BUILT AROUND<br/>
              <span style={{ color:LIME }}>YOUR ACTUAL LIFE?</span>
            </div>
            <p style={{ fontSize:14, color:"#aaa", marginBottom:22, lineHeight:1.6, maxWidth:400, margin:"0 auto 22px" }}>
              Takeaway, weekends, eating out — all accounted for. Most clients see a real shift within 4–6 weeks without overhauling anything.
            </p>
            <a href="https://www.deansweetpt.com" target="_blank" rel="noopener noreferrer" style={{ display:"inline-block", background:LIME, color:DARK, border:"none", borderRadius:8, padding:"15px 36px", fontFamily:"'Bebas Neue', sans-serif", fontSize:20, letterSpacing:2, cursor:"pointer", textDecoration:"none" }}>
              SEE COACHING OPTIONS →
            </a>
          </div>

          {/* FOOTER */}
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:24, fontSize:12, color:"#555" }}>
            <span>Stats saved on this device</span>
            <button onClick={clearAll} style={{ background:"none", border:"none", color:"#666", fontSize:12, cursor:"pointer", textDecoration:"underline" }}>
              Clear & start over
            </button>
          </div>

          <p style={{ fontSize:11, color:"#444", textAlign:"center", marginTop:16, lineHeight:1.6 }}>
            Calorie & protein data based on publicly available Australian nutritional information. Maintenance calories calculated using the Mifflin-St Jeor equation. Protein target based on 1.6g per kg bodyweight. All figures are estimates — actual values vary by serving size, preparation, and individual metabolism. General guidance only, not medical or dietary advice.
          </p>
        </div>
        )}
      </div>
    </>
  );
}
