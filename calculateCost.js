import { OFFERS } from "./config.js";

export function calculateCost(baseCost, pkg) {
  const deliveryCost =
    baseCost + pkg.weight * 10 + pkg.distance * 5;

  let discount = 0;
  const offer = OFFERS[pkg.offerCode];

  if (
    offer &&
    pkg.distance >= offer.minDistance &&
    pkg.distance <= offer.maxDistance &&
    pkg.weight >= offer.minWeight &&
    pkg.weight <= offer.maxWeight
  ) {
    discount = deliveryCost * offer.discount;
  }

  return {
    ...pkg,
    discount: Number(discount.toFixed(2)),
    totalCost: Number((deliveryCost - discount).toFixed(2))
  };
}
