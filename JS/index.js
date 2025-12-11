//http://api.weatherapi.com/v1/forecast.json?key=88b1345826f749ff8c1115808250912&q=07112&days=3 => API

// HTML Elements
var searchInput = document.querySelector(".search");
var searchIcon = document.querySelector(".search-icon");
// App Variables
// Functions
// Events
searchInput.addEventListener("input", function () {
  searchIcon.classList.add("sec-color");
});
document.addEventListener("click", function () {
  searchIcon.classList.remove("sec-color");
});
