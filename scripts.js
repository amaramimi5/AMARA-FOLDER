 cars = [
  {
    name: "Tesla Model S",
    image: "./images/download (4).jfif",
    price: "$180 / day",
    people: "4 People",
    range: "400km",
    type: "Electric"
  },
  {
    name: "Tesla Model E",
    image: "./images/download (4).jfif",
    price: "$150 / day",
    people: "4 People",
    range: "400km",
    type: "Electric"
  },
  {
    name: "Tesla Model Y",
    image: "./images/download (4).jfif",
    price: "$200 / day",
    people: "4 People",
    range: "400km",
    type: "Electric"
  }
];


localStorage.setItem("carDeals", JSON.stringify(cars));


const getCars = JSON.parse(localStorage.getItem("carDeals"));


const carContainer = document.getElementById("carContainer");

getCars.forEach(car => {
  const card = document.createElement("div");
  card.className = "card";
card.innerHTML = `
  <img src="${car.image}" alt="${car.name}">
  <h3>${car.name}</h3>
  <div class="features">
    <p>${car.people}</p>
    <p>${car.type}</p>
  </div>
  <div class="features">
    <p>${car.range}</p>
    <p>Autopilot</p>
  </div>

  <div class="bottom">
    <p class="price">${car.price}</p>
    <a href="#" class="link">Rent Now</a>
  </div>
`;


  carContainer.appendChild(card);
});
