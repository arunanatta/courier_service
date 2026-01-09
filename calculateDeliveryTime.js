export function calculateDeliveryTime(packages, vehicles, speed, maxLoad) {
    
  const vehicleAvailableAt = Array(vehicles).fill(0);
  const remaining = [...packages];

  while (remaining.length > 0) {
    let v = 0;
    for (let i = 1; i < vehicles; i++) {
      if (vehicleAvailableAt[i] < vehicleAvailableAt[v]) {
        v = i;
      }
    }

    const startTime = vehicleAvailableAt[v];

    let results = [];
    let maxWeight = 0;

    const n = remaining.length;

    for (let mask = 1; mask < (1 << n); mask++) {
      let shipment = [];
      let weight = 0;

      for (let i = 0; i < n; i++) {
        if (mask & (1 << i)) {
          shipment.push(remaining[i]);
          weight += remaining[i].weight;
        }
      }

      if (weight > maxLoad) continue;

      if (
        shipment.length > results.length ||
        (shipment.length === results.length && weight > maxWeight)
      ) {
        results = shipment;
        maxWeight = weight;
      }
    }

    let maxDistance = 0;

    for (const pkg of results) {
      pkg.estimatedDeliveryTime = startTime + pkg.distance / speed;
      if (pkg.distance > maxDistance) {
        maxDistance = pkg.distance;
      }
    }

    vehicleAvailableAt[v] =
      startTime + (2 * maxDistance) / speed;

    for (const pkg of results) {
      remaining.splice(remaining.indexOf(pkg), 1);
    }
  }

  for (const pkg of packages) {
    pkg.estimatedDeliveryTime =
      Math.floor(pkg.estimatedDeliveryTime * 100) / 100;
  }
}
