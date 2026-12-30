// Common questions shown on the home page (and given to Google as page data).
// Edit here to change both.
import { SHOP_URL } from "../config/shop.js";

export const FAQ = [
  {
    q: "Where is Anchan Clinic?",
    a: "Anchan Clinic is in Arjuna Complex, Dhanvantari Road, NH 66, Padubidri, Udupi district, Karnataka 574111.",
  },
  {
    q: "Who is the doctor at Anchan Ayurveda?",
    a: "Dr. Narayana T. Anchan (Dr. N. T. Anchan) is the Ayurvedic physician at Anchan Clinic. He has been practising since 1980 and is the founder of Anchan Ayurvedic Industries.",
  },
  {
    q: "How do I book a consultation?",
    a: "Call or WhatsApp +91 94484 45440 before you visit, and we will confirm a suitable time with the doctor.",
  },
  {
    q: "Where can I buy Anchan Ayurveda medicines?",
    a: "Order from our online shop, or buy from stores in Padubidri, Udupi, Mangalore, Bangalore, Mysore, Hassan, Shimoga and other towns.",
    links: [
      { label: "Visit the shop", href: SHOP_URL },
      { label: "Find a store", href: `${SHOP_URL}/stores` },
    ],
  },
  {
    q: "Are Anchan Ayurveda and Anchan Ayurvedic Industries the same?",
    a: "Yes. Anchan Ayurvedic Industries, Padubidri, is the company that makes the medicines. Anchan Ayurveda is the name our products and clinic are known by.",
  },
];
