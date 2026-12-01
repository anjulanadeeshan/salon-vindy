/**
 * Starting prices shown on the Services page.
 *
 * Enter the confirmed starting price as a whole LKR amount.
 * Example: 2500 is displayed as "From LKR 2,500".
 * Keep a value as null when the price is not confirmed yet.
 */
export const serviceStartingPrices: Record<string, number | null> = {
  "Haircuts & Styling": null,
  "Hair Coloring": null,
  "Hair Treatments": null,
  "Keratin Treatment": null,
  "Hair Relaxing": null,
  "Hair Straightening": null,
  "Hydra Facial": null,
  "Facial Treatments": null,
  "Clean-up": null,
  "Eyebrow Shaping": null,
  "Threading": null,
  "Bridal & Party Makeup": null,
  "Manicure": null,
  "Pedicure": null,
};

const lkrNumber = new Intl.NumberFormat("en-LK", {
  maximumFractionDigits: 0,
});

export function formatStartingPrice(price: number | null | undefined) {
  return price == null ? null : `From LKR ${lkrNumber.format(price)}`;
}
