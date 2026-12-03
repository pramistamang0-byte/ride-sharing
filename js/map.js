// Shared map helpers (Leaflet + OpenStreetMap, no API key needed).
function createMap(id) {
  const map = L.map(id, { maxBounds: [[24, 78], [32, 90]] });
  map.fitBounds(NEPAL_BOUNDS);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(map);
  return map;
}

// Asks the free OSRM service for the real driving route. Returns null if it fails.
async function getRoadRoute(a, b) {
  try {
    const url = `https://router.project-osrm.org/route/v1/driving/${a.lng},${a.lat};${b.lng},${b.lat}?overview=full&geometries=geojson`;
    const data = await (await fetch(url)).json();
    if (data.code === "Ok" && data.routes.length) {
      const r = data.routes[0];
      return { coords: r.geometry.coordinates.map(([lng, lat]) => [lat, lng]), km: r.distance / 1000, mins: r.duration / 60 };
    }
  } catch (e) { console.warn("Road route failed:", e); }
  return null;
}

// Builds (but does not add) a layer with two markers and the route line.
async function drawRoute(a, b, names) {
  const road = await getRoadRoute(a, b);
  const A = [a.lat, a.lng], B = [b.lat, b.lng];
  const line = road
    ? L.polyline(road.coords, { color: "#dc143c", weight: 5 })
    : L.polyline([A, B], { color: "#dc143c", weight: 4, dashArray: "8 8" });
  const layer = L.layerGroup([
    L.marker(A).bindPopup(t("pickup_lbl") + " " + names.from),
    L.marker(B).bindPopup(t("drop_lbl") + " " + names.to),
    line
  ]);
  return { layer, bounds: line.getBounds(), road: !!road, km: road && road.km, mins: road && road.mins };
}

function routeText(r) {
  if (!r.road) return t("straight_note");
  const h = Math.floor(r.mins / 60), m = Math.round(r.mins % 60);
  return `${t("est_drive")}: ${num(Math.round(r.km))} ${t("km")} · ${h ? num(h) + " " + t("hr") + " " : ""}${num(m)} ${t("min")}`;
}
