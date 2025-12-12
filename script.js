// Simple emission factors (approximate, for demo only)
const FACTORS = {
  CAR_PER_KM: 0.18,        // kg CO2e per km by car
  BUS_PER_KM: 0.09,        // kg CO2e per km by bus
  ELECTRICITY_PER_KWH: 0.5, // kg CO2e per kWh
  MEAT_MEAL: 2.5           // kg CO2e per meat-based meal
};

// Get elements
const kmCarInput = document.getElementById("kmCar");
const kmBusInput = document.getElementById("kmBus");
const kwhInput = document.getElementById("kwhElectricity");
const mealsInput = document.getElementById("meatMeals");

const calcBtn = document.getElementById("calcBtn");
const resetBtn = document.getElementById("resetBtn");

const totalEl = document.getElementById("totalFootprint");
const breakdownList = document.getElementById("breakdownList");
const chart = document.getElementById("chart");

// Helper: safe number
function getNumber(input) {
  const value = parseFloat(input.value);
  return isNaN(value) || value < 0 ? 0 : value;
}

// Build chart rows once
const chartCategories = [
  { key: "transport", label: "Transport" },
  { key: "electricity", label: "Power" },
  { key: "food", label: "Food" }
];

const barMap = {}; // store DOM references

chartCategories.forEach(cat => {
  const row = document.createElement("div");
  row.className = "bar-row";

  const label = document.createElement("span");
  label.className = "bar-label";
  label.textContent = cat.label;

  const bar = document.createElement("div");
  bar.className = "bar";

  const fill = document.createElement("div");
  fill.className = `bar-fill ${cat.key}`;
  bar.appendChild(fill);

  const value = document.createElement("span");
  value.className = "bar-value";
  value.textContent = "0 kg";

  row.appendChild(label);
  row.appendChild(bar);
  row.appendChild(value);

  chart.appendChild(row);

  barMap[cat.key] = { fill, value };
});

// Calculation
function calculateFootprint() {
  const kmCar = getNumber(kmCarInput);
  const kmBus = getNumber(kmBusInput);
  const kwh = getNumber(kwhInput);
  const meals = getNumber(mealsInput);

  const carEmissions = kmCar * FACTORS.CAR_PER_KM;
  const busEmissions = kmBus * FACTORS.BUS_PER_KM;
  const transportTotal = carEmissions + busEmissions;

  const electricityTotal = kwh * FACTORS.ELECTRICITY_PER_KWH;
  const foodTotal = meals * FACTORS.MEAT_MEAL;

  const total = transportTotal + electricityTotal + foodTotal;

  // Update total text
  totalEl.textContent = `Total: ${total.toFixed(2)} kg CO₂e / day`;

  // Update breakdown list
  breakdownList.innerHTML = "";
  const items = [
    { label: "Transport", value: transportTotal },
    { label: "Electricity", value: electricityTotal },
    { label: "Food", value: foodTotal }
  ];

  items.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.label}: ${item.value.toFixed(2)} kg CO₂e`;
    breakdownList.appendChild(li);
  });

  // Update chart bars (relative to max)
  const maxVal = Math.max(transportTotal, electricityTotal, foodTotal, 1);
  barMap.transport.fill.style.width = `${(transportTotal / maxVal) * 100}%`;
  barMap.transport.value.textContent = `${transportTotal.toFixed(1)} kg`;

  barMap.electricity.fill.style.width = `${(electricityTotal / maxVal) * 100}%`;
  barMap.electricity.value.textContent = `${electricityTotal.toFixed(1)} kg`;

  barMap.food.fill.style.width = `${(foodTotal / maxVal) * 100}%`;
  barMap.food.value.textContent = `${foodTotal.toFixed(1)} kg`;
}

// Reset form and outputs
function resetAll() {
  kmCarInput.value = "";
  kmBusInput.value = "";
  kwhInput.value = "";
  mealsInput.value = "";
  totalEl.textContent = "Total: 0 kg CO₂e / day";
  breakdownList.innerHTML = "";
  Object.values(barMap).forEach(ref => {
    ref.fill.style.width = "0%";
    ref.value.textContent = "0 kg";
  });
}

// Event listeners
calcBtn.addEventListener("click", calculateFootprint);
resetBtn.addEventListener("click", resetAll);
