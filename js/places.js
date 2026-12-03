// Common places in Nepal with approximate coordinates (works without internet lookups).
const PLACES = [
  ["Kathmandu","काठमाडौं",27.7172,85.3240],["Lalitpur","ललितपुर",27.6588,85.3247],
  ["Bhaktapur","भक्तपुर",27.6710,85.4298],["Banepa","बनेपा",27.6310,85.5214],
  ["Dhulikhel","धुलिखेल",27.6195,85.5388],["Pokhara","पोखरा",28.2096,83.9856],
  ["Bharatpur","भरतपुर",27.6833,84.4333],["Sauraha","सौराहा",27.5833,84.4967],
  ["Hetauda","हेटौंडा",27.4287,85.0322],["Gorkha","गोरखा",28.0000,84.6333],
  ["Besisahar","बेसीशहर",28.2333,84.3833],["Damauli","दमौली",27.9833,84.2833],
  ["Baglung","बागलुङ",28.2667,83.6000],["Tansen","तानसेन",27.8667,83.5500],
  ["Butwal","बुटवल",27.7006,83.4484],["Bhairahawa","भैरहवा",27.5000,83.4500],
  ["Lumbini","लुम्बिनी",27.4840,83.2760],["Nepalgunj","नेपालगञ्ज",28.0500,81.6167],
  ["Surkhet","सुर्खेत",28.6000,81.6333],["Dhangadhi","धनगढी",28.6833,80.6000],
  ["Mahendranagar","महेन्द्रनगर",28.9667,80.1833],["Birgunj","वीरगञ्ज",27.0104,84.8770],
  ["Janakpur","जनकपुर",26.7288,85.9261],["Itahari","इटहरी",26.6650,87.2800],
  ["Biratnagar","विराटनगर",26.4525,87.2718],["Dharan","धरान",26.8120,87.2840],
  ["Kakarbhitta","काकरभिट्टा",26.6500,88.1500]
].map(([en, ne, lat, lng]) => ({ en, ne, lat, lng }));

const PICKUPS = ["Kalanki","Koteshwor","Ratnapark","Balkhu","Gongabu Bus Park","Sundhara","Lagankhel","Chabahil","Thankot","Jawalakhel"];
const NEPAL_BOUNDS = [[26.3, 80.0], [30.5, 88.3]];

// Finds a place by English or Nepali name
function findPlace(q) {
  q = (q || "").trim().toLowerCase();
  if (!q) return null;
  return PLACES.find(p => p.en.toLowerCase() === q || p.ne === q) || null;
}

function fillDatalists() {
  const pl = document.getElementById("placeList");
  if (pl) pl.innerHTML = PLACES.map(p => `<option value="${p.en}">${p.ne}</option>`).join("");
  const pk = document.getElementById("pickupList");
  if (pk) pk.innerHTML = PICKUPS.map(n => `<option value="${n}">`).join("");
}
