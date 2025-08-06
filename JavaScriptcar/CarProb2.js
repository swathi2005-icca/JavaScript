import { inventory } from './inventory.js';

// ==== Problem #2 ====
function findLastCar() {
  return inventory[inventory.length - 1];
}

const lastCar = findLastCar();

if (lastCar) 
    {
        console.log(`Last car is a ${lastCar.car_make} ${lastCar.car_model}`);
    } 
    else
     {
        console.log("Inventory is empty.");
    }
