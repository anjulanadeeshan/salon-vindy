/**
 * TEMPORARY approximate starting prices shown on the Services page.
 *
 * Enter the confirmed starting price as a whole LKR amount.
 * Example: 2500 is displayed as "From LKR 2,500".
 * Keep a value as null when the price is not confirmed yet.
 */
export const serviceStartingPrices: Record<string, number | null> = {
  "Haircuts & Styling": 2500,
  "Hair Coloring": 4500,
  "Hair Treatments": 3500,
  "Keratin Treatment": 12000,
  "Hair Relaxing": 6500,
  "Hair Straightening": 7500,
  "Hydra Facial": 6500,
  "Facial Treatments": 4500,
  "Clean-up": 3000,
  "Eyebrow Shaping": 700,
  "Threading": 500,
  "Bridal & Party Makeup": 10000,
  "Manicure": 2000,
  "Pedicure": 2500,
  "Nail Art & Design": null,
  "Nail Extensions & Gel": null,
};

const lkrNumber = new Intl.NumberFormat("en-LK", {
  maximumFractionDigits: 0,
});

export function formatStartingPrice(price: number | null | undefined) {
  return price == null ? null : `From LKR ${lkrNumber.format(price)}`;
}
