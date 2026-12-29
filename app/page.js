"use client";
import { useEffect, useMemo, useState } from "react";

const WA = "201276294317";
const PRODUCTS = [
  { id: 1, img: "/img/p01.jpg", cat: "necklaces", price: 349, old: 429, tag: { ar: "انتي غزالتي 🦌", en: "My little deer 🦌" },
    name: { ar: "سلسلة «انتي غزالتي»", en: "“You Are My Deer” Necklace" },
    sub: { ar: "قرون ذهبي وحجر وردي وكريستال", en: "Gold antlers, pink stone & crystal" },
    desc: { ar: "السلسلة اللي كتبنا عليها «انتي غزالتي… You are gorgeous». جابلك الهدية ولا لسه؟ استانلس ذهبي بحجر وردي وورد كريستال صغير.", en: "The necklace from our “You are gorgeous” card. Gold stainless with a pink stone and tiny crystal flowers." } },
  { id: 2, img: "/img/p02.jpg", cat: "necklaces", price: 329, tag: { ar: "Elegant ✨", en: "Elegant ✨" },
    name: { ar: "سلسلة الدمعة الأنيقة", en: "Elegant Teardrop Necklace" },
    sub: { ar: "تعليقة كريستال في علبة طويلة", en: "Crystal pendant, long gift box" },
    desc: { ar: "تعليقة دمعة بفصوص بتلمع على سلسلة رقيقة، بتوصل في علبتها الطويلة جاهزة للإهداء.", en: "A sparkling teardrop pendant on a delicate chain, arriving in its long gift box." } },
  { id: 3, img: "/img/p03.jpg", cat: "sets", price: 549, old: 649, tag: { ar: "حلويااات 🌸", en: "Sweet set 🌸" },
    name: { ar: "طقم الورد والفيونكة", en: "Flower & Bow Set" },
    sub: { ar: "سلسلة ورد + انسيال فيونكة", en: "Flower necklace + bow bracelet" },
    desc: { ar: "حلويااات في علبة بيضا: سلسلة ورد كريستال وانسيال فيونكة متناسقين، طقم كامل من غير ما تفكري.", en: "A crystal flower necklace with a matching bow bracelet in a white box — a complete set." } },
  { id: 4, img: "/img/p04.jpg", cat: "bracelets", price: 279,
    name: { ar: "انسيال الفروع الوردي", en: "Pink Vine Bracelet" },
    sub: { ar: "فروع ذهبي وفصوص وردي", en: "Gold vines, pink stones" },
    desc: { ar: "من بوكس «أنت عُمري»: فروع ذهبي متشابكة بفصوص وردي رقيقة، بيتلبس لوحده أو مع سلسلة متناسقة.", en: "From the “You are my life” box: intertwined gold vines with delicate pink stones." } },
  { id: 5, img: "/img/p05.jpg", cat: "sets", price: 899, old: 1099, tag: { ar: "البوكس الكامل 💗", en: "The full box 💗" },
    name: { ar: "بوكس «هفضل احبك طول العمر»", en: "“Love You Forever” Box" },
    sub: { ar: "٣ سلاسل + انسيال + خواتم في شنطة وردي", en: "3 necklaces + bracelet + rings, pink case" },
    desc: { ar: "الشنطة الوردي الشهيرة عندنا مليانة: ثلاث سلاسل وانسيال وخواتم. لما يجيلها البوكس كله ويقولها أنت عُمري.", en: "Our signature blush case, full: three necklaces, a bracelet and rings." } },
  { id: 6, img: "/img/p06.jpg", cat: "sets", price: 749, tag: { ar: "ساعة + طقم", en: "Watch set" },
    name: { ar: "بوكس النجمة والساعة الوردي", en: "Star & Pink Watch Box" },
    sub: { ar: "سلسلة نجمة + ساعة + انسيال + خواتم", en: "Star necklace + watch + bracelet + rings" },
    desc: { ar: "الدنيا مع اللي بنحبهم أحلى حاجة: سلسلة نجمة ذهبي وساعة وردي وانسيال كريستال وخواتم، كله في شنطة حورية الوردي.", en: "Gold star necklace, pink watch, crystal bracelet and rings in the blush Houraya case." } },
  { id: 7, img: "/img/p07.jpg", cat: "rings", price: 249, tag: { ar: "في علبة ليلكي 💜", en: "Lilac box 💜" },
    name: { ar: "خاتم الإنفينيتي الكريستال", en: "Infinity Crystal Ring" },
    sub: { ar: "حجر كبير وخط كريستال", en: "Statement stone, crystal line" },
    desc: { ar: "لما يجيلك الخاتم أنتي نساتي الأربعة: خاتم إنفينيتي بحجر كبير بيلمع، في علبته اليلكي.", en: "An infinity ring with a big sparkling stone, in its lilac box." } },
  { id: 8, img: "/img/p08.jpg", cat: "necklaces", price: 299, tag: { ar: "New Collection ✨", en: "New Collection ✨" },
    name: { ar: "سلاسل الكوليكشن الجديد", en: "New Collection Necklaces" },
    sub: { ar: "قلب، بجعة، وردة، شمس وقمر — اختاري تعليقتك", en: "Heart, swan, flower, sun & moon — pick yours" },
    desc: { ar: "الكوليكشن الجديد استانلس: تعليقات قلب وبجعة ووردة وشمس وقمر على سلاسل ذهبي. عليهم أوفر خطير، اكتبي التعليقة اللي عجباكي في ملاحظات الطلب.", en: "New stainless collection: heart, swan, flower, sun and moon pendants on gold chains. Note your pick at checkout." } },
  { id: 9, img: "/img/p09.jpg", cat: "rings", price: 199, old: 259, tag: { ar: "استانلس بيور 🌸", en: "Pure stainless 🌸" },
    name: { ar: "خواتم استانلس بيور", en: "Pure Stainless Rings" },
    sub: { ar: "عشرات التصاميم الذهبي — اختاري شكلك", en: "Dozens of gold designs — pick yours" },
    desc: { ar: "صينية الخواتم الشهيرة: خواتم استانلس بيور ذهبي بأشكال قلب وورد وفيونكة. اكتبي الشكل والمقاس في ملاحظات الطلب.", en: "Our famous ring tray: pure stainless gold rings — hearts, flowers, bows. Note design and size at checkout." } },
  { id: 10, img: "/img/p10.jpg", cat: "bracelets", price: 269, tag: { ar: "٣ ألوان 🥀", en: "3 colours 🥀" },
    name: { ar: "انسيال وردة التوليب", en: "Tulip Rose Bracelet" },
    sub: { ar: "ورد أحمر وورق أخضر — ٣ ألوان", en: "Red roses, green leaves — 3 colours" },
    desc: { ar: "وفرنا أحلى ثلاث ألوان من انسيال وردة التوليب. قولولنا أني أحلى لون عجبكوا، واكتبيه في ملاحظات الطلب.", en: "Our tulip bracelet in three colours — tell us your favourite in the order notes." } },
  { id: 11, img: "/img/p11.jpg", cat: "necklaces", price: 319,
    name: { ar: "سلسلة الوردة اللي بتنور", en: "Glowing Rose Necklace" },
    sub: { ar: "عباد شمس + تعليقة محفورة", en: "Sunflower + engraved bar" },
    desc: { ar: "سلسلة الوردة اللي بتنور: عباد شمس ذهبي مع تعليقة محفورة «I will always choose you».", en: "A gold sunflower with an engraved “I will always choose you” bar." } },
  { id: 12, img: "/img/p12.jpg", cat: "sets", price: 849, old: 999, tag: { ar: "بوكس الخطيبة 💍", en: "Fiancée box 💍" },
    name: { ar: "بوكس الهدية الكامل", en: "Complete Gift Box" },
    sub: { ar: "سلاسل + انسيال + خواتم في شنطة وردي", en: "Necklaces + bracelet + rings, pink case" },
    desc: { ar: "زي بوكس محمد لخطيبته بالظبط: سلاسل وانسيال وخواتم متناسقين في الشنطة الوردي، جاهز يوصلها ويفرحها.", en: "Like Mohamed's box for his fiancée: matching necklaces, bracelet and rings in the blush case." } },
];
const CATS = [
  { id: "all", ar: "الكل ✨", en: "All ✨" },
  { id: "necklaces", ar: "سلاسل", en: "Necklaces" },
  { id: "bracelets", ar: "انسيالات", en: "Bracelets" },
  { id: "rings", ar: "خواتم", en: "Rings" },
  { id: "sets", ar: "بوكسات وهدايا 🎁", en: "Boxes & gifts 🎁" },
];
const GOVS = [
  ["القاهرة", "Cairo", 55], ["الجيزة", "Giza", 55], ["الإسكندرية", "Alexandria", 70],
  ["الدقهلية", "Dakahlia", 75], ["الشرقية", "Sharqia", 70], ["القليوبية", "Qalyubia", 60],
  ["الغربية", "Gharbia", 70], ["المنوفية", "Monufia", 65], ["البحيرة", "Beheira", 75],
  ["كفر الشيخ", "Kafr El Sheikh", 75], ["دمياط", "Damietta", 80], ["بورسعيد", "Port Said", 80],
  ["الإسماعيلية", "Ismailia", 75], ["السويس", "Suez", 75], ["الفيوم", "Faiyum", 70],
  ["بني سويف", "Beni Suef", 75], ["المنيا", "Minya", 85], ["أسيوط", "Assiut", 90],
  ["سوهاج", "Sohag", 95], ["قنا", "Qena", 100], ["الأقصر", "Luxor", 105],
  ["أسوان", "Aswan", 110], ["البحر الأحمر", "Red Sea", 110], ["الوادي الجديد", "New Valley", 120],
  ["مطروح", "Matrouh", 110], ["شمال سيناء", "North Sinai", 115], ["جنوب سيناء", "South Sinai", 120],
];
const T = {
  ar: { dir: "rtl", egp: "ج.م", demo: "نسخة تجريبية للعرض — الأسعار تقديرية",
    ship: "شحن لكل محافظات مصر 🇪🇬", orderNow: "اطلبي أونلاين في دقيقة — من غير انتظار رد الرسائل",
    shop: "التشكيلة", gift: "البوكسات", story: "حكايتنا", search: "دوري على قطعة…",
    heroEyebrow: "استانلس ما بيغيرش لونه ✨ · Everyday accessories",
    heroTitleA: "جواب صغير", heroTitleB: "بيقولها", heroScript: "انتي غزالتي",
    heroLead: "سلاسل وانسيالات وخواتم وبوكسات هدايا من حورية — اختاري قطعتك، ادفعي كاش أو إنستاباي أو فوري، وتوصلك لباب البيت في أي محافظة.",
    heroCta: "تصفحي التشكيلة 💜", heroCta2: "بوكسات الهدايا 🎁",
    trust: ["🚚 شحن لكل مصر", "💵 كاش / إنستاباي / فوري", "✨ استانلس ضد الصدأ"],
    marquee: ["انتي غزالتي 🦌", "جابلك الهدية ولا لسه؟", "استانلس ما بيصديش", "شحن لكل المحافظات", "أنت عُمري ❤️", "حلويااات 🌸"],
    shopTitle: "اختاري قطعتك", shopSub: "كل صورة من تصويرنا على الطبيعة — اللي بتشوفيه هو اللي بيوصلك",
    add: "أضيفي للسلة", added: "اتضافت للسلة 💜", noRes: "مفيش قطع مطابقة… جربي كلمة تانية",
    est: "سعر تقديري (ديمو)",
    giftTitle: "لما يجيلها البوكس كله… ويقولها أنت عُمري",
    giftText: "الشنطة الوردي الشهيرة عندنا مليانة سلاسل وانسيالات وخواتم متناسقة، جاهزة توصلها لحد باب البيت مع كارت إهداء منك.",
    giftCta: "اطلبي البوكس دلوقتي",
    perks: [["🚚", "شحن لكل مصر", "بنوصل لكل المحافظات الـ٢٧، والتوصيل بيتحسب على حسب محافظتك عند إتمام الطلب."],
      ["✨", "استانلس أصلي", "قطع استانلس للاستخدام اليومي، ما بتغيرش لونها ولا بتصدي."],
      ["💗", "فيدباك البنات", "هايلايت الفيدباك عندنا مليان صور ورسايل بنات طلبوا وفرحوا — شوفيه على إنستجرام."],
      ["💌", "هدية جاهزة", "كل قطعة بتوصل في علبتها، والبوكسات جاهزة للإهداء على طول."]],
    stats: [["16.2K", "بنت بتتابعنا"], ["303+", "قطعة اتصورت عندنا"], ["27", "محافظة بنوصلها"]],
    storyTitle: "حورية… تفاصيل رقيقة، معمولة علشانك",
    storyText: "حورية براند إكسسوارات استانلس للاستخدام اليومي، بيبيع من إنستجرام وتيك توك وبيوصل لكل مصر. كل قطعة بتتصور عندنا على الطبيعة — على كروتنا الليلكي وبوكساتنا الوردي — وكل بوكس بيطلع كأنه جواب صغير للي هتستلمه.",
    policy: "سياستنا: لا يوجد استرجاع أو استبدال إلا في أخطاء المقاس.",
    cart: "سلة التسوق", empty: "سلتك فاضية لسه 💜", emptySub: "اختاري قطعة من التشكيلة وهتظهر هنا",
    subtotal: "المجموع الفرعي", shipping: "الشحن", total: "الإجمالي", free: "مجاني 🎉",
    freeNote: "شحن مجاني للطلبات من ١٥٠٠ ج.م", checkout: "إتمام الطلب ←", cont: "كملي تسوق",
    coTitle: "إتمام الطلب", coSub: "املّي بياناتك وهنجهز طلبك على طول — من غير ما تستني رد رسالة",
    contactT: "بيانات التواصل", name: "الاسم بالكامل", phone: "رقم الموبايل (واتساب)", email: "البريد الإلكتروني",
    addressT: "عنوان التوصيل", gov: "المحافظة", govPh: "اختاري المحافظة", city: "المدينة / المركز",
    area: "المنطقة / الحي", street: "الشارع", building: "رقم العمارة والشقة والدور",
    landmark: "علامة مميزة (اختياري)", notes: "ملاحظات (اختياري) — لون أو مقاس أو اسم على كارت الهدية",
    payT: "طريقة الدفع", cod: "الدفع عند الاستلام", codSub: "ادفعي كاش لما طلبك يوصلك",
    instapay: "إنستاباي", instapaySub: "حوّلي على إنستاباي واكتبي اسم المُرسل",
    fawry: "فوري", fawrySub: "هيوصلك كود دفع فوري على موبايلك",
    card: "بطاقة بنكية", cardSub: "دفع تجريبي — مش هيتخصم حاجة",
    sender: "اسم المُرسل على إنستاباي", fawryPhone: "رقم الموبايل لكود فوري",
    cardNum: "رقم البطاقة", cardName: "الاسم على البطاقة", cardExp: "تاريخ الانتهاء (MM/YY)", cardCvv: "CVV",
    summary: "ملخص الطلب", place: "تأكيد الطلب", placing: "جاري تأكيد الطلب…",
    back: "← رجوع للمتجر", qty: "الكمية",
    errName: "اكتبي الاسم بالكامل", errPhone: "اكتبي رقم موبايل مصري صحيح (١١ رقم يبدأ بـ 01)",
    errEmail: "اكتبي بريد إلكتروني صحيح", errGov: "اختاري المحافظة", errCity: "اكتبي المدينة / المركز",
    errArea: "اكتبي المنطقة / الحي", errStreet: "اكتبي الشارع", errBuilding: "اكتبي رقم العمارة والشقة",
    errSender: "اكتبي اسم المُرسل على إنستاباي", errFawry: "اكتبي رقم موبايل صحيح لكود فوري",
    errCard: "اكتبي رقم بطاقة صحيح من ١٦ رقم", errCardName: "اكتبي الاسم على البطاقة",
    errExp: "اكتبي تاريخ انتهاء صحيح في المستقبل", errCvv: "اكتبي CVV من ٣ أرقام",
    errCart: "سلتك فاضية — ضيفي قطعة الأول",
    doneTitle: "طلبك اتأكد يا قمر 💜", doneSub: "هنجهز قطعتك في علبتها ونبعتلك تأكيد على واتساب",
    orderNo: "رقم الطلب", eta: "التوصيل المتوقع", payWith: "الدفع", deliverTo: "التوصيل إلى",
    again: "كملي تسوق", help: "محتاجة مساعدة؟ كلمينا واتساب",
    footerNote: "نسخة تجريبية (Demo) لعرض فكرة المتجر على براند حورية — الأسعار ورسوم الشحن تقديرية للعرض فقط، والصور من إنستجرام البراند.",
    rights: "Houraya Accessories — @houraya_accessories",
    home: "الرئيسية", close: "إغلاق", remove: "حذف", view: "عرض",
  },
  en: { dir: "ltr", egp: "EGP", demo: "Demo concept — prices are estimates",
    ship: "Shipping all over Egypt 🇪🇬", orderNow: "Order online in a minute — no waiting for DM replies",
    shop: "Shop", gift: "Gift boxes", story: "Our story", search: "Search pieces…",
    heroEyebrow: "Stainless that keeps its colour ✨ · Everyday accessories",
    heroTitleA: "A little letter", heroTitleB: "that says", heroScript: "you are my deer",
    heroLead: "Necklaces, bracelets, rings and gift boxes from Houraya — pick your piece, pay cash, InstaPay or Fawry, and get it delivered anywhere in Egypt.",
    heroCta: "Shop the collection 💜", heroCta2: "Gift boxes 🎁",
    trust: ["🚚 All over Egypt", "💵 Cash / InstaPay / Fawry", "✨ Tarnish-free stainless"],
    marquee: ["You are my deer 🦌", "Did he get you the gift yet?", "Stainless, never rusts", "Shipping everywhere", "You are my life ❤️", "Sweet pieces 🌸"],
    shopTitle: "Pick your piece", shopSub: "Every photo is ours, in real life — what you see is what arrives",
    add: "Add to cart", added: "Added to cart 💜", noRes: "No matching pieces… try another word",
    est: "Estimated price (demo)",
    giftTitle: "When the whole box arrives… and he says “you are my life”",
    giftText: "Our signature blush case, full of matching necklaces, bracelets and rings — delivered to her door with your gift card.",
    giftCta: "Order the box now",
    perks: [["🚚", "All over Egypt", "We deliver to all 27 governorates; shipping is calculated by your governorate at checkout."],
      ["✨", "Real stainless", "Everyday stainless pieces that keep their colour and never rust."],
      ["💗", "Girls' feedback", "Our feedback highlights are full of happy customers — see them on Instagram."],
      ["💌", "Gift-ready", "Every piece arrives boxed; gift boxes are ready to give."]],
    stats: [["16.2K", "girls follow us"], ["303+", "pieces photographed"], ["27", "governorates served"]],
    storyTitle: "Houraya… delicate details, made for you",
    storyText: "Houraya is an everyday stainless-accessories brand selling through Instagram and TikTok, delivering all over Egypt. Every piece is photographed by us in real life — on our lilac cards and blush boxes — and every box leaves like a little letter to whoever receives it.",
    policy: "Our policy: no returns or exchanges except size mistakes.",
    cart: "Your cart", empty: "Your cart is still empty 💜", emptySub: "Pick a piece and it will appear here",
    subtotal: "Subtotal", shipping: "Shipping", total: "Total", free: "Free 🎉",
    freeNote: "Free shipping on orders over 1,500 EGP", checkout: "Checkout →", cont: "Continue shopping",
    coTitle: "Checkout", coSub: "Fill in your details and we will prepare your order right away — no waiting for a DM reply",
    contactT: "Contact details", name: "Full name", phone: "Mobile number (WhatsApp)", email: "Email address",
    addressT: "Delivery address", gov: "Governorate", govPh: "Choose governorate", city: "City / district",
    area: "Area / neighbourhood", street: "Street", building: "Building, apartment & floor",
    landmark: "Landmark (optional)", notes: "Notes (optional) — colour, size, or a name for the gift card",
    payT: "Payment method", cod: "Cash on delivery", codSub: "Pay cash when your order arrives",
    instapay: "InstaPay", instapaySub: "Transfer via InstaPay and write the sender name",
    fawry: "Fawry", fawrySub: "A Fawry payment code will be sent to your mobile",
    card: "Bank card", cardSub: "Demo payment — nothing will be charged",
    sender: "Sender name on InstaPay", fawryPhone: "Mobile number for the Fawry code",
    cardNum: "Card number", cardName: "Name on card", cardExp: "Expiry (MM/YY)", cardCvv: "CVV",
    summary: "Order summary", place: "Place order", placing: "Placing your order…",
    back: "← Back to shop", qty: "Qty",
    errName: "Enter your full name", errPhone: "Enter a valid Egyptian mobile (11 digits starting 01)",
    errEmail: "Enter a valid email address", errGov: "Choose your governorate", errCity: "Enter city / district",
    errArea: "Enter area / neighbourhood", errStreet: "Enter your street", errBuilding: "Enter building & apartment",
    errSender: "Enter the InstaPay sender name", errFawry: "Enter a valid mobile for the Fawry code",
    errCard: "Enter a valid 16-digit card number", errCardName: "Enter the name on the card",
    errExp: "Enter a valid future expiry date", errCvv: "Enter the 3-digit CVV",
    errCart: "Your cart is empty — add a piece first",
    doneTitle: "Your order is confirmed 💜", doneSub: "We will box your piece and send a WhatsApp confirmation",
    orderNo: "Order number", eta: "Estimated delivery", payWith: "Payment", deliverTo: "Deliver to",
    again: "Continue shopping", help: "Need help? Message us on WhatsApp",
    footerNote: "Demo concept store for Houraya Accessories — prices and shipping are estimates for presentation only; photos are from the brand's Instagram.",
    rights: "Houraya Accessories — @houraya_accessories",
    home: "Home", close: "Close", remove: "Remove", view: "View",
  },
};
const fmt = (n) => n.toLocaleString("en-US");
const validPhone = (s) => /^01[0125]\d{8}$/.test((s || "").replace(/[\s-]/g, ""));
const validEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((s || "").trim());

export default function Page() {
  const [lang, setLang] = useState("ar");
  const t = T[lang];
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const [cart, setCart] = useState({});
  const [view, setView] = useState("home"); // home | checkout | done
  const [cartOpen, setCartOpen] = useState(false);
  const [quick, setQuick] = useState(null);
  const [toast, setToast] = useState("");
  const [order, setOrder] = useState(null);
  const [placing, setPlacing] = useState(false);
  const [pay, setPay] = useState("cod");
  const [f, setF] = useState({ name: "", phone: "", email: "", gov: "", city: "", area: "", street: "", building: "", landmark: "", notes: "", sender: "", fawryPhone: "", cardNum: "", cardName: "", cardExp: "", cardCvv: "" });
  const [errs, setErrs] = useState({});

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
  }, [lang, t.dir]);
  useEffect(() => { window.scrollTo(0, 0); }, [view]);

  const items = useMemo(() => Object.entries(cart).map(([id, qty]) => ({ p: PRODUCTS.find((x) => x.id === +id), qty })).filter((x) => x.p), [cart]);
  const count = items.reduce((a, x) => a + x.qty, 0);
  const subtotal = items.reduce((a, x) => a + x.p.price * x.qty, 0);
  const govRow = GOVS.find((g) => g[0] === f.gov);
  const shipping = !govRow ? 0 : subtotal >= 1500 ? 0 : govRow[2];
  const total = subtotal + shipping;

  const filtered = PRODUCTS.filter((p) =>
    (cat === "all" || p.cat === cat) &&
    (!q.trim() || (p.name.ar + p.name.en + p.sub.ar + p.sub.en).toLowerCase().includes(q.trim().toLowerCase())));

  const add = (p) => {
    setCart((c) => ({ ...c, [p.id]: (c[p.id] || 0) + 1 }));
    setToast(t.added); setTimeout(() => setToast(""), 1800);
  };
  const setQty = (id, qty) => setCart((c) => { const n = { ...c }; if (qty <= 0) delete n[id]; else n[id] = qty; return n; });
  const upd = (k) => (e) => { setF((s) => ({ ...s, [k]: e.target.value })); setErrs((s) => ({ ...s, [k]: "" })); };

  const place = () => {
    const e = {};
    if (!items.length) e.cart = t.errCart;
    if (f.name.trim().length < 3) e.name = t.errName;
    if (!validPhone(f.phone)) e.phone = t.errPhone;
    if (!validEmail(f.email)) e.email = t.errEmail;
    if (!f.gov) e.gov = t.errGov;
    if (!f.city.trim()) e.city = t.errCity;
    if (!f.area.trim()) e.area = t.errArea;
    if (!f.street.trim()) e.street = t.errStreet;
    if (!f.building.trim()) e.building = t.errBuilding;
    if (pay === "instapay" && f.sender.trim().length < 3) e.sender = t.errSender;
    if (pay === "fawry" && !validPhone(f.fawryPhone)) e.fawryPhone = t.errFawry;
    if (pay === "card") {
      if (!/^\d{16}$/.test(f.cardNum.replace(/[\s-]/g, ""))) e.cardNum = t.errCard;
      if (f.cardName.trim().length < 3) e.cardName = t.errCardName;
      const m = f.cardExp.match(/^(\d{2})\/(\d{2})$/);
      const now = new Date();
      if (!m || +m[1] < 1 || +m[1] > 12 || (2000 + +m[2]) * 12 + +m[1] < now.getFullYear() * 12 + now.getMonth() + 1) e.cardExp = t.errExp;
      if (!/^\d{3}$/.test(f.cardCvv)) e.cardCvv = t.errCvv;
    }
    setErrs(e);
    if (Object.keys(e).length) {
      const first = document.querySelector("[data-err='1']");
      if (first) first.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setPlacing(true);
    setTimeout(() => {
      const eta = new Date(Date.now() + 4 * 864e5);
      setOrder({
        no: "HRY-" + Math.floor(100000 + Math.random() * 900000),
        eta: eta.toLocaleDateString(lang === "ar" ? "ar-EG" : "en-GB", { weekday: "long", day: "numeric", month: "long" }),
        total, subtotal, shipping, pay, items: items.map((x) => ({ ...x })),
        name: f.name, gov: lang === "ar" ? f.gov : govRow[1], city: f.city, area: f.area,
      });
      setCart({}); setPlacing(false); setView("done");
    }, 900);
  };

  const payLabel = (k) => ({ cod: t.cod, instapay: t.instapay, fawry: t.fawry, card: t.card }[k]);
  const field = (k, label, props = {}) => (
    <label className="fld" key={k}>
      <span>{label}</span>
      <input value={f[k]} onChange={upd(k)} data-err={errs[k] ? "1" : undefined} aria-invalid={!!errs[k]} {...props} />
      {errs[k] && <em className="err">{errs[k]}</em>}
    </label>
  );

  return (
    <div className="wrap">
      <div className="ribbon">✉️ {t.demo} · {t.ship}</div>
      <header className="head">
        <button className="logo" onClick={() => setView("home")} aria-label="Houraya">
          <span className="logoMark">ح</span>
          <span className="logoText">HOURAYA<small>{lang === "ar" ? "حورية · إكسسوارات استانلس" : "Accessories · stainless"}</small></span>
        </button>
        <nav className="nav">
          <a href="#shop" onClick={() => setView("home")}>{t.shop}</a>
          <a href="#gift" onClick={() => setView("home")}>{t.gift}</a>
          <a href="#story" onClick={() => setView("home")}>{t.story}</a>
        </nav>
        <div className="headBtns">
          <button className="langBtn" onClick={() => setLang(lang === "ar" ? "en" : "ar")}>{lang === "ar" ? "EN" : "عربي"}</button>
          <button className="cartBtn" onClick={() => setCartOpen(true)} aria-label={t.cart}>🛍️{count > 0 && <b>{count}</b>}</button>
        </div>
      </header>

      {view === "home" && (
        <main>
          <section className="hero">
            <div className="heroText">
              <p className="eyebrow">{t.heroEyebrow}</p>
              <h1>{t.heroTitleA}<br />{t.heroTitleB} <span className="script">“{t.heroScript}”</span></h1>
              <p className="lead">{t.heroLead}</p>
              <div className="heroCtas">
                <a className="btn primary" href="#shop">{t.heroCta}</a>
                <a className="btn ghost" href="#gift">{t.heroCta2}</a>
              </div>
              <ul className="trust">{t.trust.map((x) => <li key={x}>{x}</li>)}</ul>
              <p className="orderNow">💌 {t.orderNow}</p>
            </div>
            <div className="heroCard">
              <img src="/img/p01.jpg" alt={PRODUCTS[0].name[lang]} />
              <span className="stamp">Houraya 💜</span>
              <button className="heroAdd" onClick={() => add(PRODUCTS[0])}>{t.add} · {fmt(PRODUCTS[0].price)} {t.egp}</button>
            </div>
          </section>

          <div className="marquee" aria-hidden="true"><div>{[...t.marquee, ...t.marquee].map((x, i) => <span key={i}>{x} ✦ </span>)}</div></div>

          <section id="shop" className="section">
            <h2>{t.shopTitle}</h2>
            <p className="sub">{t.shopSub} · {t.est}</p>
            <div className="tools">
              <div className="cats">
                {CATS.map((c) => <button key={c.id} className={cat === c.id ? "on" : ""} onClick={() => setCat(c.id)}>{c[lang]}</button>)}
              </div>
              <input className="search" placeholder={t.search} value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            {filtered.length === 0 && <p className="noRes">{t.noRes}</p>}
            <div className="grid">
              {filtered.map((p, i) => (
                <article className={"card tilt" + (i % 3)} key={p.id}>
                  <button className="cardImg" onClick={() => setQuick(p)} aria-label={p.name[lang]}>
                    <img src={p.img} alt={p.name[lang]} loading="lazy" />
                    {p.tag && <span className="tag">{p.tag[lang]}</span>}
                  </button>
                  <div className="cardBody">
                    <h3>{p.name[lang]}</h3>
                    <p>{p.sub[lang]}</p>
                    <div className="priceRow">
                      <strong>{fmt(p.price)} {t.egp}</strong>
                      {p.old && <s>{fmt(p.old)}</s>}
                    </div>
                    <small className="est">{t.est}</small>
                    <button className="btn primary small" onClick={() => add(p)}>{t.add}</button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="gift" className="gift">
            <img src="/img/p05.jpg" alt={PRODUCTS[4].name[lang]} />
            <div>
              <h2>{t.giftTitle}</h2>
              <p>{t.giftText}</p>
              <button className="btn primary" onClick={() => { add(PRODUCTS[4]); setCartOpen(true); }}>
                {t.giftCta} · {fmt(PRODUCTS[4].price)} {t.egp}
              </button>
            </div>
          </section>

          <section className="perks">
            {t.perks.map(([ic, h, b]) => <div className="perk" key={h}><span>{ic}</span><h3>{h}</h3><p>{b}</p></div>)}
          </section>
          <section className="stats">
            {t.stats.map(([n, l]) => <div key={l}><strong>{n}</strong><span>{l}</span></div>)}
          </section>

          <section id="story" className="story">
            <img src="/img/p08.jpg" alt="" />
            <div>
              <h2>{t.storyTitle}</h2>
              <p>{t.storyText}</p>
              <p className="policy">{t.policy}</p>
              <a className="btn ghost" href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer">💬 {t.help}</a>
            </div>
          </section>
        </main>
      )}

      {view === "checkout" && (
        <main className="checkout">
          <button className="backBtn" onClick={() => setView("home")}>{t.back}</button>
          <h1>{t.coTitle}</h1>
          <p className="sub">{t.coSub}</p>
          {errs.cart && <p className="err big" data-err="1">{errs.cart}</p>}
          <div className="coGrid">
            <form className="coForm" onSubmit={(e) => { e.preventDefault(); place(); }} noValidate>
              <fieldset>
                <legend>{t.contactT}</legend>
                {field("name", t.name, { autoComplete: "name", placeholder: lang === "ar" ? "مثال: مريم أحمد" : "e.g. Mariam Ahmed" })}
                <div className="two">
                  {field("phone", t.phone, { inputMode: "tel", autoComplete: "tel", placeholder: "01xxxxxxxxx", dir: "ltr" })}
                  {field("email", t.email, { type: "email", autoComplete: "email", placeholder: "name@email.com", dir: "ltr" })}
                </div>
              </fieldset>
              <fieldset>
                <legend>{t.addressT}</legend>
                <label className="fld">
                  <span>{t.gov}</span>
                  <select value={f.gov} onChange={upd("gov")} data-err={errs.gov ? "1" : undefined} aria-invalid={!!errs.gov}>
                    <option value="">{t.govPh}</option>
                    {GOVS.map((g) => <option key={g[0]} value={g[0]}>{lang === "ar" ? g[0] : g[1]} — {g[2]} {t.egp}</option>)}
                  </select>
                  {errs.gov && <em className="err">{errs.gov}</em>}
                </label>
                <div className="two">
                  {field("city", t.city, { placeholder: lang === "ar" ? "مثال: مدينة نصر" : "e.g. Nasr City" })}
                  {field("area", t.area, { placeholder: lang === "ar" ? "مثال: الحي الثامن" : "e.g. District 8" })}
                </div>
                <div className="two">
                  {field("street", t.street)}
                  {field("building", t.building)}
                </div>
                {field("landmark", t.landmark)}
                <label className="fld"><span>{t.notes}</span>
                  <textarea value={f.notes} onChange={upd("notes")} rows={2} /></label>
              </fieldset>
              <fieldset>
                <legend>{t.payT}</legend>
                {[["cod", "💵", t.cod, t.codSub], ["instapay", "📱", t.instapay, t.instapaySub],
                  ["fawry", "🧾", t.fawry, t.fawrySub], ["card", "💳", t.card, t.cardSub]].map(([k, ic, h, s]) => (
                  <label className={"payOpt" + (pay === k ? " on" : "")} key={k}>
                    <input type="radio" name="pay" checked={pay === k} onChange={() => setPay(k)} />
                    <span className="payIc">{ic}</span>
                    <span><strong>{h}</strong><small>{s}</small></span>
                  </label>
                ))}
                {pay === "instapay" && field("sender", t.sender)}
                {pay === "fawry" && field("fawryPhone", t.fawryPhone, { inputMode: "tel", placeholder: "01xxxxxxxxx", dir: "ltr" })}
                {pay === "card" && (
                  <>
                    {field("cardNum", t.cardNum, { inputMode: "numeric", placeholder: "4242 4242 4242 4242", dir: "ltr", autoComplete: "cc-number" })}
                    {field("cardName", t.cardName, { autoComplete: "cc-name" })}
                    <div className="two">
                      {field("cardExp", t.cardExp, { placeholder: "MM/YY", dir: "ltr", inputMode: "numeric" })}
                      {field("cardCvv", t.cardCvv, { placeholder: "123", dir: "ltr", inputMode: "numeric" })}
                    </div>
                  </>
                )}
              </fieldset>
              <button className="btn primary placeBtn" type="submit" disabled={placing}>
                {placing ? t.placing : `${t.place} · ${fmt(total)} ${t.egp}`}
              </button>
              <a className="helpLink" href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer">💬 {t.help}</a>
            </form>

            <aside className="summary">
              <h2>{t.summary}</h2>
              {items.length === 0 && <p>{t.empty}</p>}
              {items.map(({ p, qty }) => (
                <div className="sumItem" key={p.id}>
                  <img src={p.img} alt="" />
                  <div><strong>{p.name[lang]}</strong><small>{t.qty}: {qty}</small></div>
                  <span>{fmt(p.price * qty)} {t.egp}</span>
                </div>
              ))}
              <dl>
                <div><dt>{t.subtotal}</dt><dd>{fmt(subtotal)} {t.egp}</dd></div>
                <div><dt>{t.shipping}{govRow ? ` (${lang === "ar" ? govRow[0] : govRow[1]})` : ""}</dt>
                  <dd>{!govRow ? "—" : shipping === 0 ? t.free : `${fmt(shipping)} ${t.egp}`}</dd></div>
                <div className="grand"><dt>{t.total}</dt><dd>{fmt(total)} {t.egp}</dd></div>
              </dl>
              <p className="freeNote">{t.freeNote} · {t.est}</p>
            </aside>
          </div>
          <div className="stickyPlace">
            <div><small>{t.total}</small><strong>{fmt(total)} {t.egp}</strong></div>
            <button className="btn primary" onClick={place} disabled={placing}>{placing ? t.placing : t.place}</button>
          </div>
        </main>
      )}

      {view === "done" && order && (
        <main className="done">
          <div className="doneCard">
            <span className="doneIc">💌</span>
            <h1>{t.doneTitle}</h1>
            <p>{t.doneSub}</p>
            <dl>
              <div><dt>{t.orderNo}</dt><dd dir="ltr">{order.no}</dd></div>
              <div><dt>{t.eta}</dt><dd>{order.eta}</dd></div>
              <div><dt>{t.payWith}</dt><dd>{payLabel(order.pay)}</dd></div>
              <div><dt>{t.deliverTo}</dt><dd>{order.name} — {order.gov}، {order.city}، {order.area}</dd></div>
              <div><dt>{t.subtotal}</dt><dd>{fmt(order.subtotal)} {t.egp}</dd></div>
              <div><dt>{t.shipping}</dt><dd>{order.shipping === 0 ? t.free : `${fmt(order.shipping)} ${t.egp}`}</dd></div>
              <div className="grand"><dt>{t.total}</dt><dd>{fmt(order.total)} {t.egp}</dd></div>
            </dl>
            <div className="doneItems">
              {order.items.map(({ p, qty }) => (
                <div className="sumItem" key={p.id}><img src={p.img} alt="" />
                  <div><strong>{p.name[lang]}</strong><small>{t.qty}: {qty}</small></div>
                  <span>{fmt(p.price * qty)} {t.egp}</span></div>
              ))}
            </div>
            <button className="btn primary" onClick={() => setView("home")}>{t.again}</button>
            <a className="helpLink" href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer">💬 {t.help}</a>
          </div>
        </main>
      )}

      <footer className="foot">
        <strong>HOURAYA 💜</strong>
        <p>{t.footerNote}</p>
        <p>{t.policy}</p>
        <p>{t.rights} · <a href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer" dir="ltr">01276294317</a></p>
      </footer>

      {view === "home" && (
        <nav className="bottomNav">
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>🏠<span>{t.home}</span></button>
          <a href="#shop">✨<span>{t.shop}</span></a>
          <a href="#gift">🎁<span>{t.gift}</span></a>
          <button onClick={() => setCartOpen(true)}>🛍️<span>{t.cart}{count ? ` (${count})` : ""}</span></button>
        </nav>
      )}

      {cartOpen && (
        <div className="overlay" onClick={() => setCartOpen(false)}>
          <aside className="drawer" onClick={(e) => e.stopPropagation()} aria-label={t.cart}>
            <div className="drawerHead"><h2>{t.cart}</h2>
              <button className="iconBtn" onClick={() => setCartOpen(false)} aria-label={t.close}>✕</button></div>
            {items.length === 0 ? <div className="emptyBox"><p>{t.empty}</p><small>{t.emptySub}</small></div> : (
              <>
                {items.map(({ p, qty }) => (
                  <div className="cartItem" key={p.id}>
                    <img src={p.img} alt="" />
                    <div className="cartInfo">
                      <strong>{p.name[lang]}</strong>
                      <span>{fmt(p.price)} {t.egp}</span>
                      <div className="qtyRow">
                        <button onClick={() => setQty(p.id, qty - 1)} aria-label="-">−</button>
                        <b>{qty}</b>
                        <button onClick={() => setQty(p.id, qty + 1)} aria-label="+">+</button>
                        <button className="removeBtn" onClick={() => setQty(p.id, 0)}>{t.remove}</button>
                      </div>
                    </div>
                    <strong>{fmt(p.price * qty)}</strong>
                  </div>
                ))}
                <dl className="cartTotals">
                  <div><dt>{t.subtotal}</dt><dd>{fmt(subtotal)} {t.egp}</dd></div>
                </dl>
                <p className="freeNote">{t.freeNote}</p>
                <button className="btn primary wide" onClick={() => { setCartOpen(false); setView("checkout"); }}>{t.checkout}</button>
                <button className="btn ghost wide" onClick={() => setCartOpen(false)}>{t.cont}</button>
              </>
            )}
          </aside>
        </div>
      )}

      {quick && (
        <div className="overlay" onClick={() => setQuick(null)}>
          <div className="quick" onClick={(e) => e.stopPropagation()}>
            <button className="iconBtn quickClose" onClick={() => setQuick(null)} aria-label={t.close}>✕</button>
            <img src={quick.img} alt={quick.name[lang]} />
            <div className="quickBody">
              <h3>{quick.name[lang]}</h3>
              <p className="quickSub">{quick.sub[lang]}</p>
              <p>{quick.desc[lang]}</p>
              <div className="priceRow"><strong>{fmt(quick.price)} {t.egp}</strong>{quick.old && <s>{fmt(quick.old)}</s>}</div>
              <small className="est">{t.est}</small>
              <button className="btn primary wide" onClick={() => { add(quick); setQuick(null); setCartOpen(true); }}>{t.add}</button>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
