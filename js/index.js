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

//fetch data

async function Getdata() {
  return await (await fetch("https://science.nasa.gov/wp-json/wp/v2/apod-basic")).json();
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
}
async function Getinit() {
  apodLoading.classList.remove("hidden"); // اظهر الـ spinner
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

Getinit();
