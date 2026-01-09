import readline from "node:readline";
import { calculateCost } from "./calculateCost.js";
import { calculateDeliveryTime } from "./calculateDeliveryTime.js"

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let baseCost = 0;
let packageCount = 0;
let packages = [];
let inputNum = 0;
let vehicleConfig = null;
let packagesDone = false;


rl.on("line", line => {

  if (!line.trim()) {
    if (packagesDone) rl.close();
    return;
  }
  if (inputNum === 0) {
    const [cost, count] = line.split(" ").map(Number);
    baseCost = cost;
    packageCount = count;
    inputNum++;
    return;
  }

  if(packages.length < packageCount){
    const [packageId, weight, distance, offerCode] = line.split(" ");
    packages.push({
        packageId,
        weight: Number(weight),
        distance: Number(distance),
        offerCode
    });
    
    if (packages.length === packageCount) {
      packagesDone = true;
    }
    return;
  }

  const [vehicles, speed, maxLoad] = line.split(" ").map(Number);
  vehicleConfig = { vehicles, speed, maxLoad };

  rl.close();
});

rl.on("close", () => {
  const costCalculated = packages.map(pkg =>
    calculateCost(baseCost, pkg)
  );

  if (vehicleConfig) {
    calculateDeliveryTime(
      costCalculated,
      vehicleConfig.vehicles,
      vehicleConfig.speed,
      vehicleConfig.maxLoad
    );
  }

  costCalculated.forEach(p => {
    if (vehicleConfig) {
      console.log(
        `${p.packageId} ${p.discount} ${p.totalCost} ${p.estimatedDeliveryTime}`
      );
    } else {
      console.log(`${p.packageId} ${p.discount} ${p.totalCost}`);
    }
  });
});
