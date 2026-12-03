// English / Nepali text. Add a key to both languages to translate new text.
const I18N = {
  en: {
    nav_find:"Find a ride", nav_offer:"Offer a ride",
    hero_h1:"Going the same way?<br>Share the seat.",
    hero_lead:"Find a driver heading to your destination, or post your own trip and share the fuel cost.",
    from:"Leaving from", to:"Going to", date:"Date", time:"Time",
    from_ph:"e.g. Kathmandu", to_ph:"e.g. Pokhara",
    search:"Search rides", filter:"Filter", available:"Available rides",
    offer_title:"Offer a ride", name:"Your name", phone:"Mobile number",
    phone_hint:"10 digits, starts with 98 or 97", vehicle:"Vehicle",
    v_bike:"Motorbike", v_car:"Car", v_jeep:"Jeep / SUV", v_micro:"Micro / Hiace",
    pickup:"Pickup point (optional)", pickup_ph:"e.g. Kalanki",
    seats:"Free seats", price:"Price per seat (Rs)", rs:"Rs",
    post:"Post ride", posting:"Posting...", posted:"Ride posted.",
    bad_phone:"Enter a valid mobile number, like 9812345678.",
    seats_left:"seat(s) left", driver:"Driver", view_route:"View route",
    book:"Book seat", full:"Full", pickup_at:"Pickup",
    no_rides:"No rides found. Change your search or", offer_link:"offer a ride.",
    booked:"Seat booked. Call the driver to confirm:", no_map:"This ride has no map location.",
    pickup_lbl:"Pickup:", drop_lbl:"Drop-off:", sample:"Sample",
    km:"km", hr:"h", min:"min", est_drive:"Estimated drive",
    straight_note:"Road route unavailable, showing a straight line.",
    map_hint:"Tap a city on the map to set where you leave from, then where you go.",
    routes_hint:"Dotted lines are available rides. Tap one to see the road route."
  },
  ne: {
    nav_find:"यात्रा खोज्नुहोस्", nav_offer:"यात्रा प्रस्ताव गर्नुहोस्",
    hero_h1:"एउटै बाटो जाँदै हुनुहुन्छ?<br>सिट बाँडौं।",
    hero_lead:"आफ्नो गन्तव्यतर्फ जाने चालक खोज्नुहोस्, वा आफ्नो यात्रा पोस्ट गरेर इन्धन खर्च बाँड्नुहोस्।",
    from:"कहाँबाट", to:"कहाँसम्म", date:"मिति", time:"समय",
    from_ph:"जस्तै: काठमाडौं", to_ph:"जस्तै: पोखरा",
    search:"यात्रा खोज्नुहोस्", filter:"छान्नुहोस्", available:"उपलब्ध यात्राहरू",
    offer_title:"यात्रा प्रस्ताव गर्नुहोस्", name:"तपाईंको नाम", phone:"मोबाइल नम्बर",
    phone_hint:"१० अङ्क, ९८ वा ९७ बाट सुरु", vehicle:"सवारी साधन",
    v_bike:"मोटरसाइकल", v_car:"कार", v_jeep:"जिप / एसयूभी", v_micro:"माइक्रो / हाइस",
    pickup:"चढ्ने ठाउँ (ऐच्छिक)", pickup_ph:"जस्तै: कलंकी",
    seats:"खाली सिट", price:"प्रति सिट भाडा (रु)", rs:"रु",
    post:"यात्रा पोस्ट गर्नुहोस्", posting:"पोस्ट हुँदैछ...", posted:"यात्रा पोस्ट भयो।",
    bad_phone:"मान्य मोबाइल नम्बर राख्नुहोस्, जस्तै ९८१२३४५६७८।",
    seats_left:"सिट बाँकी", driver:"चालक", view_route:"बाटो हेर्नुहोस्",
    book:"सिट बुक गर्नुहोस्", full:"भरियो", pickup_at:"चढ्ने ठाउँ",
    no_rides:"कुनै यात्रा भेटिएन। खोजी परिवर्तन गर्नुहोस् वा", offer_link:"यात्रा प्रस्ताव गर्नुहोस्।",
    booked:"सिट बुक भयो। पक्का गर्न चालकलाई फोन गर्नुहोस्:", no_map:"यस यात्राको नक्सा स्थान छैन।",
    pickup_lbl:"चढ्ने:", drop_lbl:"ओर्लने:", sample:"नमुना",
    km:"कि.मी.", hr:"घण्टा", min:"मिनेट", est_drive:"अनुमानित यात्रा",
    straight_note:"सडक मार्ग उपलब्ध भएन, सीधा रेखा देखाइएको छ।",
    map_hint:"कहाँबाट जाने र कहाँसम्म जाने भनेर नक्सामा सहर छुनुहोस्।",
    routes_hint:"थोप्ला रेखाहरू उपलब्ध यात्रा हुन्। सडक मार्ग हेर्न एउटा छुनुहोस्।"
  }
};

let lang = "en";
try { lang = localStorage.getItem("lang") || "en"; } catch (e) {}

const t = k => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;
// Formats numbers (Nepali digits when Nepali is selected)
const num = n => {
  const s = Number(n).toLocaleString("en-IN");
  return lang === "ne" ? s.replace(/\d/g, d => "०१२३४५६७८९"[d]) : s;
};
const placeLabel = name => {
  const p = findPlace(name);
  return p ? (lang === "ne" ? p.ne : p.en) : name;
};

function applyLang() {
  document.documentElement.lang = lang === "ne" ? "ne" : "en";
  document.querySelectorAll("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll("[data-i18n-html]").forEach(el => el.innerHTML = t(el.dataset.i18nHtml));
  document.querySelectorAll("[data-i18n-ph]").forEach(el => el.placeholder = t(el.dataset.i18nPh));
  const b = document.getElementById("langBtn");
  if (b) b.textContent = lang === "en" ? "नेपाली" : "English";
  document.dispatchEvent(new Event("langchange"));
}

document.addEventListener("DOMContentLoaded", () => {
  fillDatalists();
  const b = document.getElementById("langBtn");
  if (b) b.onclick = () => {
    lang = lang === "en" ? "ne" : "en";
    try { localStorage.setItem("lang", lang); } catch (e) {}
    applyLang();
  };
  applyLang();
});
