let btnToday = document.querySelector("#btnToday");
let btnLaunch = document.querySelector("#btnLaunch");
let btnPlanet = document.querySelector("#btnPlanet");
let todayInPlanet = document.querySelector("#today-in-space");
let launches = document.querySelector("#launches");
let planets = document.querySelector("#planets");
let featuredName = document.querySelector("#featured-name");
let featuredProvider = document.querySelector("#featured-provider");
let featuredRocket = document.querySelector("#featured-rocket");
let featuredDescription = document.querySelector("#featured-description");
var allPlanetsData = [];

btnToday.addEventListener("click", function () {
  todayInPlanet.classList.remove("hidden");
  launches.classList.add("hidden");
  planets.classList.add("hidden");

  btnToday.classList.remove("bg-blue-500/10", "text-blue-400");
  btnLaunch.classList.remove("bg-blue-500/10", "text-blue-400");
  btnPlanet.classList.remove("bg-blue-500/10", "text-blue-400");
  btnToday.classList.add("text-slate-300");
  btnLaunch.classList.add("text-slate-300");
  btnPlanet.classList.add("text-slate-300");

  // activate clicked one
  btnToday.classList.remove("text-slate-300");
  btnToday.classList.add("bg-blue-500/10", "text-blue-400");
});

btnLaunch.addEventListener("click", function () {
  todayInPlanet.classList.add("hidden");
  launches.classList.remove("hidden");
  planets.classList.add("hidden");

  btnToday.classList.remove("bg-blue-500/10", "text-blue-400");
  btnLaunch.classList.remove("bg-blue-500/10", "text-blue-400");
  btnPlanet.classList.remove("bg-blue-500/10", "text-blue-400");
  btnToday.classList.add("text-slate-300");
  btnLaunch.classList.add("text-slate-300");
  btnPlanet.classList.add("text-slate-300");

  // activate clicked one
  btnLaunch.classList.remove("text-slate-300");
  btnLaunch.classList.add("bg-blue-500/10", "text-blue-400");
});

btnPlanet.addEventListener("click", function () {
  todayInPlanet.classList.add("hidden");
  launches.classList.add("hidden");
  planets.classList.remove("hidden");

  btnToday.classList.remove("bg-blue-500/10", "text-blue-400");
  btnLaunch.classList.remove("bg-blue-500/10", "text-blue-400");
  btnPlanet.classList.remove("bg-blue-500/10", "text-blue-400");
  btnToday.classList.add("text-slate-300");
  btnLaunch.classList.add("text-slate-300");
  btnPlanet.classList.add("text-slate-300");

  // activate clicked one
  btnPlanet.classList.remove("text-slate-300");
  btnPlanet.classList.add("bg-blue-500/10", "text-blue-400");
});
/*---------------------------------------------------------First Section------------------------------------------ */

async function Today(date) {
  try {
    let res = await fetch(
      "https://api.nasa.gov/planetary/apod?api_key=kBwI0gFvQ9CdJ3h5HlrP38YHqb1bCpEMnssU71OD&date=" +
        date,
    );
    res = await res.json();
    document.querySelector("#apod-image").src = res.url;
    document.querySelector("#apod-title").textContent = res.title;
    document.querySelector("#apod-explanation").textContent = res.explanation;
    document.querySelector("#apod-copyright").textContent = res.copyright;
    document.querySelector("#apod-date").textContent = res.date;
    document.querySelector("#apod-date-detail").textContent = res.date;
    document.querySelector("#apod-date-info").textContent = res.date;
    document.querySelector("#apod-date-input").value = res.date;
    document.querySelector("#apod-date-label").textContent = res.date;
    document.querySelector("#apod-media-type").textContent = res.media_type;
  } catch (error) {
    console.log(error);
  }
}

var loadDate = document.querySelector("#load-date-btn");
var todayDate = document.querySelector("#today-apod-btn");
var date = document.querySelector("#apod-date-input");
date.value = "2026-6-21";
Today("2026-6-21");
date.addEventListener("change", function () {
  Today(date.value);
});
loadDate.addEventListener("click", function () {
  Today(date.value);
});
todayDate.addEventListener("click", function () {
  date.value = "2026-6-21";
  Today("2026-6-21");
});
/*---------------------------------------------------------Second Section------------------------------------------ */

async function Launches() {
  try {
    var launch = await fetch(
      "https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10",
    );
    launch = await launch.json();
    var launchesGrid = document.querySelector("#launches-grid");
    launchesGrid.innerHTML = "";

    var cartona = "";
    for (var i = 0; i < launch.results.length; i++) {
      var item = launch.results[i];

      var statusName = item.status.name;
      var provider = item.launch_service_provider.name;
      var vehicle = item.rocket.configuration.name;
      var location = item.pad.location.name;
      var date = new Date(item.net);
      var formattedDate = date.toLocaleDateString();
      var formattedTime = date.toLocaleTimeString();

      cartona += `
    <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
      <div class="relative h-48 bg-slate-900/50 overflow-hidden">
        <img src="${item.image.thumbnail_url}" class="w-full h-full object-cover" />
        <div class="absolute top-3 right-3">
          <span class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">
            ${statusName}
          </span>
        </div>
      </div>
      <div class="p-5">
        <div class="mb-3">
          <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
            ${item.name}
          </h4>
          <p class="text-sm text-slate-400 flex items-center gap-2">
            <i class="fas fa-building text-xs"></i>
            ${provider}
          </p>
        </div>
        <div class="space-y-2 mb-4 text-slate-300">
          <div class="flex items-center gap-2 text-sm">
            <i class="fas fa-calendar text-slate-500 w-4"></i>
            <span>${formattedDate}</span>
          </div>
          <div class="flex items-center gap-2 text-sm">
            <i class="fas fa-clock text-slate-500 w-4"></i>
            <span>${formattedTime} UTC</span>
          </div>
          <div class="flex items-center gap-2 text-sm">
            <i class="fas fa-rocket text-slate-500 w-4"></i>
            <span>${vehicle}</span>
          </div>
          <div class="flex items-center gap-2 text-sm">
            <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
            <span class="line-clamp-1">${location}</span>
          </div>
        </div>
        <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
          <button class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
            Details
          </button>
          <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
            <i class="far fa-heart"></i>
          </button>
        </div>
      </div>
    </div>
  `;
    }

    launchesGrid.innerHTML = cartona;

    var featured = launch.results[0];

    featuredName.textContent = featured.name;
    featuredProvider.textContent = featured.launch_service_provider.name;
    featuredRocket.textContent = featured.rocket.configuration.name;
    featuredDescription.textContent = featured.mission.description;
    document.getElementById("featured-image-container").innerHTML = `
  <img src="${featured.image.image_url}" class="w-full h-full object-cover" />
`;
  } catch (error) {
    console.log(error);
  }
}
Launches();

/*---------------------------------------------------------Third Section------------------------------------------ */
var nameMap = {
  Mercure: "mercury",
  Vénus: "venus",
  "La Terre": "earth",
  Mars: "mars",
  Jupiter: "jupiter",
  Saturne: "saturn",
  Uranus: "uranus",
  Neptune: "neptune",
};
var colorMap = {
  Mercure: "#eab308",
  Vénus: "#f97316",
  "La Terre": "#3b82f6",
  Mars: "#ef4444",
  Jupiter: "#fb923c",
  Saturne: "#facc15",
  Uranus: "#06b6d4",
  Neptune: "#2563eb",
};
var displayNameMap = {
  Mercure: "Mercury",
  Vénus: "Venus",
  "La Terre": "Earth",
  Mars: "Mars",
  Jupiter: "Jupiter",
  Saturne: "Saturn",
  Uranus: "Uranus",
  Neptune: "Neptune",
};
async function earth() {
  try {
    var ball = await fetch(
      "https://solar-system-opendata-proxy.vercel.app/api/planets",
    );
    ball = await ball.json();
    allPlanetsData = ball.bodies;

    var planetsGrid = document.querySelector("#planets-grid");
    planetsGrid.innerHTML = "";
    var box = "";
    var tableBox = "";

    for (var j = 0; j < ball.bodies.length; j++) {
      box += `
                  <div
              class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group"
              data-planet-id="${nameMap[ball.bodies[j].name]}"
style="--planet-color: ${colorMap[ball.bodies[j].name]}"
onmouseover="this.style.borderColor = '${colorMap[ball.bodies[j].name]}80'"
onmouseout="this.style.borderColor = '#334155'"
onclick="showPlanetDetail(allPlanetsData[${j}])"
            >
              <div class="relative mb-3 h-24 flex items-center justify-center">
                <img
                  class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
                  src="./assets/images/${nameMap[ball.bodies[j].name]}.png"
                  alt="${ball.bodies[j].name}"
                />
              </div>
              <h4 class="font-semibold text-center text-sm">${ball.bodies[j].name}</h4>
              <p class="text-xs text-slate-400 text-center">${(ball.bodies[j].semimajorAxis / 149597870.7).toFixed(2)} AU</p>
            </div>     
      `;
      tableBox += `
                    <tr onclick="showPlanetDetail(allPlanetsData[${j}])" class="hover:bg-slate-800/30 transition-colors">
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 sticky left-0 bg-slate-800 z-10"
                      >
                        <div class="flex items-center space-x-2 md:space-x-3">
                          <div
                            class="w-6 h-6 md:w-8 md:h-8 rounded-full flex-shrink-0"
                            style="background-color: ${colorMap[ball.bodies[j].name]}"
                          ></div>
                          <span
                            class="font-semibold text-sm md:text-base whitespace-nowrap"
                            >${ball.bodies[j].name}</span
                          >
                        </div>
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                        ${ball.bodies[j].semimajorAxis}
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                        ${ball.bodies[j].meanRadius}
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                        ${ball.bodies[j].mass.massValue}
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                        ${ball.bodies[j].sideralOrbit} days
                      </td>
                      <td
                        class="px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap"
                      >
                        ${ball.bodies[j].moons ? ball.bodies[j].moons.length : 0}
                      </td>
                      <td class="px-4 md:px-6 py-3 md:py-4 whitespace-nowrap">
                        <span
                          class="px-2 py-1 rounded text-xs bg-orange-500/50 text-orange-200"
                          >${ball.bodies[j].bodyType}</span
                        >
                      </td>
                    </tr>


      `;
    }
    planetsGrid.innerHTML = box;
    document.querySelector("#planet-comparison-tbody").innerHTML = tableBox;
    showPlanetDetail(allPlanetsData[2]);
  } catch (error) {
    console.log(error);
  }
}
earth();

function showPlanetDetail(planet) {
  document.querySelector("#planet-detail-name").textContent =
    displayNameMap[planet.name];
  document.querySelector("#planet-detail-image").src =
    "./assets/images/" + nameMap[planet.name] + ".png";
  document.querySelector("#planet-radius").textContent = planet.meanRadius;
  document.querySelector("#planet-mass").textContent = planet.mass.massValue;
  document.querySelector("#planet-orbital-period").textContent =
    planet.sideralOrbit;
  document.querySelector("#planet-moons").textContent = planet.moons
    ? planet.moons.length
    : 0;
  document.querySelector("#planet-gravity").textContent = planet.gravity;
  document.querySelector("#planet-distance").textContent = planet.semimajorAxis;
  document.querySelector("#planet-density").textContent = planet.density;
  document.querySelector("#planet-rotation").textContent =
    planet.sideralRotation;
  document.querySelector("#planet-discoverer").textContent =
    planet.discoveredBy || "Known since antiquity";
  document.querySelector("#planet-discovery-date").textContent =
    planet.discoveryDate || "Ancient";
  document.querySelector("#planet-body-type").textContent = planet.bodyType;
  document.querySelector("#planet-perihelion").textContent = planet.perihelion;
  document.querySelector("#planet-aphelion").textContent = planet.aphelion;
  document.querySelector("#planet-eccentricity").textContent =
    planet.eccentricity;
  document.querySelector("#planet-inclination").textContent =
    planet.inclination;
  document.querySelector("#planet-axial-tilt").textContent = planet.axialTilt;
  document.querySelector("#planet-temp").textContent = planet.avgTemp;
  document.querySelector("#planet-escape").textContent = planet.escape;
  document.querySelector("#planet-detail-description").textContent =
    planet.description;
  document.querySelector("#planet-volume").textContent =
    planet.vol.volValue + " × 10^" + planet.vol.volExponent + " km³";
}
