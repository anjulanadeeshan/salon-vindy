export type Offer = {
  title: string;
  description: string;
  terms?: string;
  image?: string;
};

// Add confirmed Salon Vindy promotions here. The page automatically shows a
// polished coming-soon state while this array is empty.
export const offers: Offer[] = [];
