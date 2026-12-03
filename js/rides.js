const listEl = document.getElementById("list");
const infoEl = document.getElementById("routeInfo");
const $ = id => document.getElementById(id);

const map = createMap("map");
const allLayer = L.layerGroup().addTo(map);   // faint lines for every listed ride
let routeLayer = null, routeToken = 0;

async function showOnMap(ride) {
  if (!ride.fromPos || !ride.toPos) { alert(t("no_map")); return; }
  const my = ++routeToken;
  if (routeLayer) { map.removeLayer(routeLayer); routeLayer = null; }
  infoEl.textContent = "...";
  const res = await drawRoute(ride.fromPos, ride.toPos, { from: placeLabel(ride.from), to: placeLabel(ride.to) });
  if (my !== routeToken) return;   // a newer click replaced this one
  routeLayer = res.layer.addTo(map);
  map.fitBounds(res.bounds, { padding: [40, 40] });
  infoEl.textContent = routeText(res);
  $("map").scrollIntoView({ behavior: "smooth", block: "center" });
}

// Matches typed text against English or Nepali place names
function placeMatches(rideName, q) {
  if (!q) return true;
  const pr = findPlace(rideName), pq = findPlace(q);
  if (pr && pq) return pr === pq;
  const hay = [rideName, pr && pr.en, pr && pr.ne].join(" ").toLowerCase();
  return hay.includes(q.toLowerCase());
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function render() {
  const f = { from: $("from").value.trim(), to: $("to").value.trim(), date: $("date").value };
  const rides = getRides().filter(r =>
    placeMatches(r.from, f.from) && placeMatches(r.to, f.to) && (!f.date || r.date === f.date));
  listEl.innerHTML = "";

  // Draw every matching ride as a faint dotted line; tap one for the road route
  allLayer.clearLayers();
  rides.forEach(r => {
    if (!r.fromPos || !r.toPos) return;
    L.polyline([[r.fromPos.lat, r.fromPos.lng], [r.toPos.lat, r.toPos.lng]],
      { color: "#003893", weight: 3, opacity: 0.45, dashArray: "4 8" })
      .on("click", () => showOnMap(r)).addTo(allLayer);
  });

  if (!rides.length) {
    listEl.innerHTML = `<p class="empty">${t("no_rides")} <a href="post-ride.html">${t("offer_link")}</a></p>`;
    return;
  }

  const hint = document.createElement("p");
  hint.className = "map-hint";
  hint.textContent = t("routes_hint");
  listEl.appendChild(hint);

  rides.forEach(ride => {
    const row = document.createElement("div");
    row.className = "ride";
    const full = ride.seats < 1;
    row.innerHTML = `
      <div>
        <h3>${esc(placeLabel(ride.from))} &rarr; ${esc(placeLabel(ride.to))}</h3>
        <div class="meta">
          ${ride.sample ? `<span class="tag">${t("sample")}</span>` : ""}
          <span class="tag">${t("v_" + (ride.vehicle || "car"))}</span>
          ${esc(ride.date)} &middot; ${esc(ride.time)} &middot; ${t("driver")}: ${esc(ride.driver)} &middot; ${num(ride.seats)} ${t("seats_left")}
          ${ride.pickup ? `<br>${t("pickup_at")}: ${esc(ride.pickup)}` : ""}
        </div>
      </div>
      <div class="actions">
        <span class="price">${t("rs")} ${num(ride.price)}</span>
        <button class="alt" data-act="map">${t("view_route")}</button>
        <button data-act="book" ${full ? "disabled" : ""}>${full ? t("full") : t("book")}</button>
      </div>`;
    row.querySelector('[data-act="map"]').onclick = () => showOnMap(ride);
    row.querySelector('[data-act="book"]').onclick = () => book(ride.id);
    listEl.appendChild(row);
  });
}

function book(id) {
  const rides = getRides();
  const ride = rides.find(r => r.id === id);
  if (!ride || ride.seats < 1) return;
  ride.seats -= 1;
  saveRides(rides);
  alert(t("booked") + " " + ride.driver + " (" + ride.phone + ")");
  render();
}

// Fill filters from the URL (when coming from the home page)
const params = new URLSearchParams(location.search);
$("from").value = params.get("from") || "";
$("to").value = params.get("to") || "";
$("date").value = params.get("date") || "";

$("filterForm").addEventListener("submit", e => { e.preventDefault(); render(); });
document.addEventListener("langchange", render);
