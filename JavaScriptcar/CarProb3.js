import { inventory } from './inventory.js';

// ==== Problem #3 ====
function getSortedCarModels() {
  const models = inventory.map((car) => car.car_model);

  models.sort((a, b) => a.localeCompare(b));

  console.log("Sorted car models:", models);
}

getSortedCarModels();
