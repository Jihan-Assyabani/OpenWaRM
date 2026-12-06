// =====================================
// WRM Map Initialization
// =====================================
var map = L.map('map');

// OSM tiles
L.tileLayer(
    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    {attribution:'&copy; OpenStreetMap contributors'}
).addTo(map)

// =====================================
// Key WRM Landmarks/Infrastructure
// =====================================
var key_landmarks = [
    {
        coords: [-6.2492472, 106.9953392],
        name: "Bendung Bekasi",
        photo: "assets/images/syphon_bekasi.jpg",
        river: "Bekasi River",
        type: "Siphon",
        description: "Water infrastructure at Bekasi."
    },
    {
        coords: [-6.2918308, 107.1152153],
        name: "Bendung Cikarang",
        photo: "assets/images/bendung_cikarang.jpg",
        river: "Cikarang River",
        type: "Weir",
        description: "Water infrastructure at Cikarang."
    },
    {
        coords: [-6.4468682, 107.3761718],
        name: "Bendung Curug Klari",
        photo: "assets/images/bendung_curug.jpg",
        river: "Citarum River",
        type: "Weir",
        description: "Water infrastructure at Curug Klari."
    }
];

// Create markers
key_landmarks.forEach(function(location) {

    var popupContent = `
        <div style="width:250px;">

            <h3>${location.name}</h3>

            <img src="${location.photo}"
                 alt="${location.name}"
                 style="width:100%; border-radius:5px;">

            <hr>

            <b>River:</b> ${location.river}<br>
            <b>Type:</b> ${location.type}<br>

            <p>${location.description}</p>

        </div>
    `;

    var marker = L.marker(location.coords)
        .addTo(map)
        .bindPopup(popupContent);

    // Automatically open selected landmarks
    if (
        location.name === "Bendung Bekasi" ||
        location.name === "Bendung Curug Klari"
    ) {
        marker.openPopup();
    }
});

// =====================================
// WRM layer groups
// =====================================
var mainRiver = L.layerGroup().addTo(map);
var rivers = L.layerGroup().addTo(map);
var reservoirs = L.layerGroup().addTo(map);
var boundaries = L.layerGroup().addTo(map);

// Load main river
fetch('wrm/rivers/kalimalang.geojson') // <--------- make this as input
    .then(response => response.json())
    .then(data => L.geoJSON(data, {
        style: {
            color: 'blue',
            weight: 4
        }
    }).addTo(mainRiver));

// Load remaining rivers
fetch('wrm/rivers/cikarang_hulu.geojson') // <--------- make this as input
    .then(response => response.json())
    .then(data => L.geoJSON(data, {
        style: {
            color: 'red',
            weight: 3
        }
    }).addTo(rivers));

// Load reservoirs
fetch('wrm/reservoirs/jatiluhur.geojson') // <--------- make this as input
    .then(response => response.json())
    .then(data => L.geoJSON(data).addTo(dams));

// Load boundaries
fetch('wrm/adm_boundaries/bekasi_kota.geojson') // <--------- make this as input
    .then(response => response.json())
    .then(data => L.geoJSON(data, {
        style: {
            color: 'black',
            weight: 1,
            fillOpacity: 0.05
        }
    }).addTo(boundaries));


// =====================================
// Layer control
// =====================================
L.control.layers(null, {
    "Kalimalang": mainRiver, // <--------- make this as input
    "Source Rivers": rivers,
    "Lakes and Reservoirs": reservoirs,
    "Administrative Boundaries": boundaries
}).addTo(map);