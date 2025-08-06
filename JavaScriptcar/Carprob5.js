import { inventory } from './inventory.js';

// ==== Problem #5 ====
function getCarsOlderThan2000() {
  //  Check if inventory has data
  if (inventory.length > 0) {
    //  Filter cars made before 2000
    const olderCars = inventory.filter((car) => car.car_year < 2000);

    //  Log the result and the count
    console.log("Cars made before 2000:", olderCars);
    console.log("Total number of older cars:", olderCars.length);

    //  Return the array
    return olderCars;
  } else {
    console.log("No cars found in inventory.");
    return [];
  }
}

getCarsOlderThan2000();
