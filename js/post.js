const form = document.getElementById("rideForm");
const msg = document.getElementById("msg");
const btn = document.getElementById("submitBtn");
const val = id => document.getElementById(id).value.trim();

// Default and maximum seats for each vehicle type
const SEATS = { bike: [1, 1], car: [3, 4], jeep: [4, 6], micro: [8, 14] };
document.getElementById("vehicle").addEventListener("change", e => {
  const [def, max] = SEATS[e.target.value];
  const s = document.getElementById("seats");
  s.max = max; s.value = def;
});
document.getElementById("vehicle").dispatchEvent(new Event("change"));

form.addEventListener("submit", async e => {
  e.preventDefault();
  msg.className = "msg";
  if (!/^9[78]\d{8}$/.test(val("phone"))) { msg.textContent = t("bad_phone"); return; }

  btn.disabled = true;
  btn.textContent = t("posting");
  const [fromPos, toPos] = await Promise.all([locate(val("from")), locate(val("to"))]);

  const rides = getRides();
  rides.push({
    id: Date.now(),
    driver: val("driver"), phone: val("phone"),
    from: val("from"), to: val("to"), pickup: val("pickup"),
    vehicle: val("vehicle"), date: val("date"), time: val("time"),
    seats: parseInt(val("seats"), 10), price: parseFloat(val("price")),
    fromPos, toPos
  });
  saveRides(rides);

  msg.className = "msg ok";
  msg.textContent = t("posted");
  form.reset();
  document.getElementById("vehicle").dispatchEvent(new Event("change"));
  btn.disabled = false;
  btn.textContent = t("post");
});

// ---- Live route preview ----
const pmap = createMap("map");
const routeInfo = document.getElementById("routeInfo");
let previewLayer = null, previewToken = 0;

async function previewRoute() {
  const f = val("from"), to = val("to");
  const my = ++previewToken;
  if (previewLayer) { pmap.removeLayer(previewLayer); previewLayer = null; }
  routeInfo.textContent = "";
  if (!f || !to) return;
  const [a, b] = await Promise.all([locate(f), locate(to)]);
  if (my !== previewToken || !a || !b) return;
  const res = await drawRoute(a, b, { from: placeLabel(f), to: placeLabel(to) });
  if (my !== previewToken) return;
  previewLayer = res.layer.addTo(pmap);
  pmap.fitBounds(res.bounds, { padding: [40, 40] });
  routeInfo.textContent = routeText(res);
}
document.getElementById("from").addEventListener("change", previewRoute);
document.getElementById("to").addEventListener("change", previewRoute);
form.addEventListener("reset", () => setTimeout(previewRoute, 0));
