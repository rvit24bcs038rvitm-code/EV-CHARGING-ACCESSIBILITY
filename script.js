// Sample station data for the prototype. Replace this with a live API/database later.
const stations = [
  {
    name: "GreenCharge - Jayanagar",
    area: "Jayanagar, Bengaluru",
    connector: "CCS2",
    power: "60 kW",
    status: "Available",
    price: 18,
    distance: "2.4 km",
    query: "GreenCharge EV charging Jayanagar Bengaluru"
  },
  {
    name: "VoltPoint - JP Nagar",
    area: "JP Nagar, Bengaluru",
    connector: "Type 2",
    power: "22 kW",
    status: "Busy",
    price: 15,
    distance: "4.1 km",
    query: "VoltPoint EV charging JP Nagar Bengaluru"
  },
  {
    name: "EcoCharge - Banashankari",
    area: "Banashankari, Bengaluru",
    connector: "Bharat AC",
    power: "7.4 kW",
    status: "Available",
    price: 12,
    distance: "5.6 km",
    query: "EV charging Banashankari Bengaluru"
  }
];

const stationList = document.getElementById("stationList");
const resultCount = document.getElementById("resultCount");
const connectorFilter = document.getElementById("connectorFilter");
const availableOnly = document.getElementById("availableOnly");
const areaInput = document.getElementById("areaInput");

function renderStations() {
  const connector = connectorFilter.value;
  const onlyAvailable = availableOnly.checked;
  const area = areaInput.value.trim().toLowerCase();

  const filtered = stations.filter((station) => {
    const matchesConnector = connector === "all" || station.connector === connector;
    const matchesAvailability = !onlyAvailable || station.status === "Available";
    const matchesArea = !area || station.area.toLowerCase().includes(area) ||
      "bengaluru".includes(area) || area.includes("bengaluru");
    return matchesConnector && matchesAvailability && matchesArea;
  });

  resultCount.textContent = `${filtered.length} station${filtered.length === 1 ? "" : "s"}`;

  if (filtered.length === 0) {
    stationList.innerHTML = '<div class="empty">No sample stations match your filters. Try another area or connector type.</div>';
    return;
  }

  stationList.innerHTML = filtered.map((station) => {
    const statusClass = station.status === "Available" ? "available" : "busy";
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(station.query)}`;
    return `
      <article class="station-card">
        <div class="card-top">
          <div class="station-icon" aria-hidden="true">⚡</div>
          <span class="status ${statusClass}">${station.status}</span>
        </div>
        <h3>${station.name}</h3>
        <p class="address">${station.area} · ${station.distance} away (sample)</p>
        <div class="details">
          <div><span class="detail-label">CONNECTOR</span><span class="detail-value">${station.connector}</span></div>
          <div><span class="detail-label">CHARGING POWER</span><span class="detail-value">${station.power}</span></div>
        </div>
        <div class="card-bottom">
          <span class="price">₹${station.price}<small> / kWh (estimate)</small></span>
          <a class="directions" href="${mapsUrl}" target="_blank" rel="noopener noreferrer">Directions ↗</a>
        </div>
      </article>`;
  }).join("");
}

document.getElementById("searchForm").addEventListener("submit", (event) => {
  event.preventDefault();
  renderStations();
});
connectorFilter.addEventListener("change", renderStations);
availableOnly.addEventListener("change", renderStations);

document.getElementById("locateBtn").addEventListener("click", () => {
  if (!("geolocation" in navigator)) {
    alert("Location is not supported by this browser. Please enter your area manually.");
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude } = position.coords;
      areaInput.value = `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
      alert("Location captured. This demo uses sample station data, so the station list is not calculated from live coordinates yet.");
    },
    () => alert("Unable to access your location. Please allow location permission or enter your area manually.")
  );
});

// Show the sample Bengaluru stations when the page first loads.
renderStations();
