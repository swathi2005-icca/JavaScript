import { inventory } from './inventory.js';

// ==== Problem #4 ====
function getCarYears() {
  if (inventory.length > 0) {
    const years = inventory.map((car) => car.car_year);

    console.log("Car years:", years);

    return years;
  } else {
    // If inventory is empty
    console.log("No cars found in inventory.");
    return [];
  }
}

getCarYears();
