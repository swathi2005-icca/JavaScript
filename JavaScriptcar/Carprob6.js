import { inventory } from './inventory.js';

// ==== Problem #6 ====
function getBMWAndAudiCars() {
  if (inventory.length > 0) {

    const BMWAndAudi = inventory.filter((car) => {
      return car.car_make === "BMW" || car.car_make === "Audi";
    });

    console.log("BMW and Audi cars:", JSON.stringify(BMWAndAudi, null, 2));

    return BMWAndAudi;
  } else {
    console.log("No cars found in inventory.");
    return [];
  }
}


getBMWAndAudiCars();