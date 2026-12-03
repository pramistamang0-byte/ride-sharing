// Saves rides in the browser (localStorage). Replace with a backend later.
const KEY = "rides";

function getRides() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw === null) { const s = sampleRides(); saveRides(s); return s; }
    return JSON.parse(raw) || [];
  } catch { return []; }
}

function saveRides(rides) {
  try { localStorage.setItem(KEY, JSON.stringify(rides)); } catch (e) {}
}

// Coordinates for a typed place: built-in list first, then OpenStreetMap (Nepal only).
async function locate(name) {
  const p = findPlace(name);
  if (p) return { lat: p.lat, lng: p.lng };
  try {
    const url = "https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=np&q=" + encodeURIComponent(name);
    const data = await (await fetch(url)).json();
    if (data.length) return { lat: +data[0].lat, lng: +data[0].lon };
  } catch (e) { console.warn("Lookup failed:", e); }
  return null;
}

function dayFromNow(n) {
  const d = new Date(); d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
}

// A few example rides so the page isn't empty the first time.
function sampleRides() {
  const mk = (i, driver, from, to, pickup, vehicle, seats, price, day, time) => {
    const a = findPlace(from), b = findPlace(to);
    return { id: i, sample: true, driver, phone: "98" + String(10000000 + i * 1111111).slice(0, 8),
      from, to, pickup, vehicle, seats, price, date: dayFromNow(day), time,
      fromPos: { lat: a.lat, lng: a.lng }, toPos: { lat: b.lat, lng: b.lng } };
  };
  return [
    mk(1, "Ram Shrestha", "Kathmandu", "Pokhara", "Kalanki", "car", 3, 1000, 1, "06:30"),
    mk(2, "Bikash Gurung", "Kathmandu", "Bharatpur", "Gongabu Bus Park", "bike", 1, 600, 1, "07:00"),
    mk(3, "Sita Tamang", "Pokhara", "Butwal", "", "jeep", 4, 700, 2, "08:00"),
    mk(4, "Hari Karki", "Kathmandu", "Dhulikhel", "Koteshwor", "micro", 6, 150, 1, "09:00"),
    mk(5, "Anita Rai", "Kathmandu", "Biratnagar", "Koteshwor", "car", 2, 2200, 3, "05:00")
  ];
}
