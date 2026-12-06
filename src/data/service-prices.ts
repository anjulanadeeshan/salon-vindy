// Update these values when the salon changes its published prices.
// Use null for services needing a quote; set from to true for starting prices.
export const serviceStartingPrices: Record<string, { amount: number; from?: boolean } | null> = {
  "Hydra Facial": { amount: 6000, from: true },
  "Normal Facial": { amount: 3000 },
  "Gold Facial": { amount: 5000 },
  "Brightening Facial": { amount: 6000 },
  "Clean Up": { amount: 1500 },
  "Full Face Threading": { amount: 500 },
  "Eyebrow Shaping": { amount: 250 },
  "Hair Cutting": { amount: 1200, from: true },
  "Hair Color (One Line)": { amount: 1300 },
  "Oil Treatment": { amount: 2000 },
  "Conditioning Treatment": { amount: 2000 },
  "Manicure": { amount: 2500 },
  "Pedicure": { amount: 2500 },
  "Waxing": { amount: 3500, from: true },
  "Normal Dressing (Makeup & Hair)": { amount: 3500 },
  "Straightening": null,
  "Rebonding": null,
  "Relaxing": null,
  "Keratin Treatment": null,
};
const lkrNumber = new Intl.NumberFormat("en-LK", { maximumFractionDigits: 0 });
export function formatStartingPrice(price: { amount: number; from?: boolean } | null | undefined) {
  return price == null ? null : `${price.from ? "From " : ""}LKR ${lkrNumber.format(price.amount)}`;
}
