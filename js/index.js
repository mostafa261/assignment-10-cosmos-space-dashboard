//variables
const apodData = document.getElementById("apod-date");
const apodDateInput = document.getElementById("apod-date-input");
const LoadBtn = document.getElementById("load-date-btn");
const TodayBtn = document.getElementById("today-apod-btn");
const apodLoading = document.getElementById("apod-loading");
const apodImage = document.getElementById("apod-image");
const apodTitle = document.getElementById("apod-title");
const apodDateDetail = document.getElementById("apod-date-detail");
const apodExplanation = document.getElementById("apod-explanation");
const apodCopyright = document.getElementById("apod-copyright");
const apodDateInfo = document.getElementById("apod-date-info");
const apodMediaType = document.getElementById("apod-media-type");
const showdate = document.getElementById("showdate");
const launchescount = document.getElementById("launches-count");
const featuredlaunch = document.getElementById("featured-launch");

//fetch data

async function Getdata() {
  return await (await fetch("https://science.nasa.gov/wp-json/wp/v2/apod-basic")).json();
}
async function GetdataLanches() {
  return await (await fetch("https://lldev.thespacedevs.com/2.3.0/launches/upcoming")).json();
}
function displayApod(data) {
  apodData.textContent = `Astronomy Picture of the Day - ${data.date}`;
  apodImage.src = data.hdurl;
  apodImage.alt = data.alt;
  apodTitle.textContent = data.title;
  apodDateDetail.innerHTML = `<i class="far fa-calendar mr-2"></i>${data.date}`;
  apodExplanation.innerHTML = data.explanation;
  apodCopyright.innerHTML = data.copyright;
  apodDateInfo.textContent = data.date;
  apodMediaType.textContent = data.media_type;
  showdate.innerHTML = `${data.date}`;
}
async function DisplayLunches(data) {
  const lanchData = await GetdataLanches();
  const luncheResult = lanchData.results[0];
  launchescount.innerHTML = lanchData.results.length;

  const launchDate = new Date(luncheResult.net);
  const dateText = launchDate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
  const timeText =
    launchDate.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", timeZone: "UTC" }) + " UTC";
  const daysLeft = Math.ceil((launchDate - new Date()) / (1000 * 60 * 60 * 24));

  var Lunche = `<div
              class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all">
              <div
                class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
                <div class="flex flex-col justify-between">
                  <div>
                    <div class="flex items-center gap-3 mb-4">
                      <span
                        class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2">
                        <i class="fas fa-star"></i>
                        Featured Launch
                      </span>
                      <span class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold">
                        ${luncheResult.status.abbrev}
                      </span>
                    </div>
                    <h3 class="text-3xl font-bold mb-3 leading-tight">${luncheResult.name}</h3>
                    <div class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400">
                      <div class="flex items-center gap-2">
                        <i class="fas fa-building"></i>
                        <span>${luncheResult.launch_service_provider.name}</span>
                      </div>
                      <div class="flex items-center gap-2">
                        <i class="fas fa-rocket"></i>
                        <span>${luncheResult.rocket.configuration.name}</span>
                      </div>
                    </div>
                    <div
                      class="inline-flex items-center gap-3 px-6 py-3 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6">
                      <i class="fas fa-clock text-2xl text-blue-400"></i>
                      <div>
                        <p class="text-2xl font-bold text-blue-400">${daysLeft}</p>
                        <p class="text-xs text-slate-400">Days Until Launch</p>
                      </div>
                    </div>
                    <div class="grid xl:grid-cols-2 gap-4 mb-6">
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                          <i class="fas fa-calendar"></i>
                          Launch Date
                        </p>
                        <p class="font-semibold">${dateText}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                          <i class="fas fa-clock"></i>
                          Launch Time
                        </p>
                        <p class="font-semibold">${timeText}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                          <i class="fas fa-map-marker-alt"></i>
                          Location
                        </p>
                        <p class="font-semibold text-sm">${luncheResult.pad.location.name}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                          <i class="fas fa-globe"></i>
                          Country
                        </p>
                        <p class="font-semibold">${luncheResult.pad.country.name}</p>
                      </div>
                    </div>
                    <p class="text-slate-300 leading-relaxed mb-6">
                      ${luncheResult.mission?.description || "No description available."}
                    </p>
                  </div>
                  <div class="flex flex-col md:flex-row gap-3">
                    <button
                      class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2">
                      <i class="fas fa-info-circle"></i>
                      View Full Details
                    </button>
                    <div class="icons self-end md:self-center">
                      <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">
                        <i class="far fa-heart"></i>
                      </button>
                      <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">
                        <i class="fas fa-bell"></i>
                      </button>
                    </div>
                  </div>
                </div>
                <div class="relative">
                  <div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50">
                    <!-- Placeholder image/icon since we can't load external images reliably without correct URLs -->
                   
                      ${
                        luncheResult.image == null
                          ? ` <div class="flex items-center justify-center h-full min-h-[400px] bg-slate-800"> <i class="fas fa-rocket text-9xl text-slate-700/50"></i>  </div>`
                          : `<img src="${luncheResult.image.image_url}" class="w-full h-full object-cover" alt="avatar">`
                      }
                    </div>
                    <div class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"></div>
                  </div>
                </div>
              </div>
            </div>`;
  document.getElementById("featured-launch").innerHTML = Lunche;
}
DisplayLunches();
async function AllupcomingLanches(data) {
  const lanchData = await GetdataLanches();
  let temp = "";
  for (let i = 1; i < lanchData.results.length; i++) {
    const luncheResult = lanchData.results[i];
    const launchDate = new Date(luncheResult.net);
    const dateText = launchDate.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    });
    const timeText =
      launchDate.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", timeZone: "UTC" }) + " UTC";
    const daysLeft = Math.ceil((launchDate - new Date()) / (1000 * 60 * 60 * 24));
    temp += `
    <div
              class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
              <div class="relative h-48 bg-slate-900/50 flex items-center justify-center">
                 ${
                   luncheResult.image == null
                     ? ` <div class="flex items-center justify-center h-full min-h-[400px] bg-slate-800"> <i class="fas fa-rocket text-9xl text-slate-700/50"></i>  </div>`
                     : `<img src="${luncheResult.image.image_url}" class="w-full h-full object-cover" alt="avatar">`
                 }
                <div class="absolute top-3 right-3">
                  <span
                    class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">
                   ${luncheResult.status.abbrev}
                  </span>
                </div>
              </div>
              <div class="p-5">
                <div class="mb-3">
                  <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                     ${luncheResult.name}
                  </h4>
                  <p class="text-sm text-slate-400 flex items-center gap-2">
                    <i class="fas fa-building text-xs"></i>
                     ${luncheResult.launch_service_provider.name}
                  </p>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar text-slate-500 w-4"></i>
                    <span class="text-slate-300">${dateText}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-clock text-slate-500 w-4"></i>
                    <span class="text-slate-300">${timeText}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-rocket text-slate-500 w-4"></i>
                    <span class="text-slate-300">${luncheResult.rocket.configuration.name}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1">${luncheResult.pad.location.name}</span>
                  </div>
                </div>
                <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
                  <button
                    class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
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
  document.getElementById("launches-grid").innerHTML = temp;
}
AllupcomingLanches();

async function Getinit() {
  apodLoading.classList.remove("hidden");
  apodImage.classList.add("hidden");
  const tdy = await Getdata();
  displayApod(tdy[0]);
  apodImage.addEventListener(
    "load",
    function () {
      apodLoading.classList.add("hidden");
      apodImage.classList.remove("hidden");
    },
    { once: true },
  );
  TodayBtn.addEventListener("click", function () {
    displayApod(tdy[0]);
  });
}
LoadBtn.addEventListener("click", async function () {
  var x = apodDateInput.value.replaceAll("-", "").slice(2);
  var res = await fetch(`https://science.nasa.gov/wp-json/wp/v2/apod-basic/${x}`);
  var data = await res.json();
  displayApod(data);
  const d = new Date(apodDateInput.value);
  showdate.textContent = d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
});

Getinit();
