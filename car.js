const carGrid = document.getElementById("shopGrid");
const garageView = document.getElementById("garageView");
const shopView = document.getElementById("shopView");
const garageGrid = document.getElementById("garage_grid");

const Cars = [
  {
    name: "abdula",
    speed: "800HP",
    price: 30000,
    pic: "icons/pexels-alex-amorales-321095-909907.jpg",
  },
  {
    name: "speeder",
    speed: "8 gears",
    price: 500,
    pic: "icons/pexels-leandro-boogalu-5876-1149601.jpg",
  },
  {
    name: "monester",
    speed: "9 gears",
    price: 600,
    pic: "icons/pexels-luftschnitzel-100582.jpg",
  },
  {
    name: "range over",
    speed: "1000HP",
    price: 40000,
    pic: "icons/pexels-mikebirdy-116675.jpg",
  },
  {
    name: "marsidiz",
    speed: "500HP",
    price: 10000,
    pic: "icons/pexels-mikebirdy-810357.jpg",
  },
  {
    name: "muscl",
    speed: "400HP",
    price: 6000,
    pic: "icons/pexels-nikita-khandelwal-178978-819805.jpg",
  },
  {
    name: "bluee 2014",
    speed: "2500HP",
    price: 4500,
    pic: "icons/pexels-nishantaneja-2393818.jpg",
  },
  {
    name: "bluee 2010",
    speed: "250HP",
    price: 4000,
    pic: "icons/pexels-nishantaneja-2393831.jpg",
  },
  {
    name: "bmw bike",
    speed: "300HP",
    price: 5000,
    pic: "icons/pexels-pixabay-104842.jpg",
  },
  {
    name: "bikyyy",
    speed: "6 gears",
    price: 100,
    pic: "icons/pexels-pixabay-276517.jpg",
  },
  {
    name: "trek pro",
    speed: "7 gears",
    price: 200,
    pic: "icons/pexels-timea-kadar-860778-2130611.jpg",
  },
  {
    name: "hamar",
    speed: "700HP",
    price: 20000,
    pic: "icons/pexels-zsolt-joo-483255-2882234.jpg",
  },
];

let garageCars = [];
let wallet = 0;
document.getElementById("MyCash").innerHTML = wallet;

let allCarsHTML = "";
Cars.forEach((car) => {
  allCarsHTML += `
    <div class="car-container">
      <div class="car">
        <img class="carpic" src="${car.pic}" />
      </div>
      <div class="carinfo">
        <div class="carname">Name: ${car.name}</div>
        <div class="carpower">Speed: ${car.speed}</div>
        <div class="carmoney">Price: ${car.price}$</div>
      </div>
      <div class="car-buttons">
        <div class="button1"><button class="buy" onclick="BuyCar(${car.price}, '${car.name}')">BUY</button></div>
        <div class="button2"><button class="rent" onclick="RentCar(${car.price}, '${car.name}')">RENT</button></div>
      </div>
    </div>
  `;
});
carGrid.innerHTML = allCarsHTML;

document.getElementById("Get_Money").addEventListener("click", function () {
  wallet += 500;
  document.getElementById("MyCash").innerHTML = wallet;
});

document.getElementById("Back_To_Shop").addEventListener("click", function () {
  shopView.style.display = "block";
  Back_To_Shop.style.display = "none";
  garageView.style.display = "none";
  My_Garage.style.display = "block";
});

document.getElementById("My_Garage").addEventListener("click", function () {
  shopView.style.display = "none";
  garageView.style.display = "block";
  My_Garage.style.display = "none";
  Back_To_Shop.style.display = "block";
  renderGarage();
});

function BuyCar(carPrice, carName) {
  if (wallet >= carPrice) {
    wallet -= carPrice;
    document.getElementById("MyCash").innerHTML = wallet;
    garageCars.push({ name: carName, status: "bought" });
    alert(`Congratulations! You have bought the ${carName}.`);
  } else {
    alert("You don't have enough money to buy this car.");
  }
}

function RentCar(carPrice, carName) {
  if (wallet >= carPrice / 10) {
    wallet -= carPrice / 10;
    document.getElementById("MyCash").innerHTML = wallet;
    garageCars.push({ name: carName, status: "rented" });
    alert(`You have rented the ${carName} for a day.`);
  } else {
    alert("You don't have enough money to rent this car.");
  }
}

function renderGarage() {
  garageGrid.innerHTML = "";
  if (garageCars.length === 0) {
    garageGrid.innerHTML =
      "<h1 style=' text-align: center;  font-family: Arial;'>Your garage is empty. Buy or rent some cars!</h1>";
    return;
  }
  garageCars.forEach((item) => {
    const carData = Cars.find((car) => car.name === item.name);
    if (carData) {
      garageGrid.innerHTML += `
      <div class="car-container">
        <div class="car"><img class="carpic" src="${carData.pic}" /></div>
        <div class="carinfo">
          <div class="carname">Name: ${carData.name}</div>
          <div class="carpower">Speed: ${carData.speed}</div>
          <div class="car-status">${item.status === "bought" ? "<span style='color: green; font-weight: bold;'>OWNED ✅</span>" : "<span style='color: red; font-weight: bold;'>RENTED 🕒</span>"}</div>
        </div>
      </div>`;
    }
  });
}
