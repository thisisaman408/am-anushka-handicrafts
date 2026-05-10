import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const SITE = {
  name: "Anushka Handicrafts",
  tagline: "Jaipur · marble · wood · metal · textile · since 2015",
  founder: "Parag Ladiwala",
  established: 2015,
  phone: "+91 96493 97700",
  phoneHref: "+919649397700",
  phoneAlt: "+91 98290 44544",
  phoneLand: "0141-2725282",
  whatsapp: "https://wa.me/919649397700",
  email: "anushkacrafts@gmail.com",
  address: "31, Jai Niwas Garden, Janta Market, Jaipur 302002",
  ig: "https://www.instagram.com/anushkahandicrafts02/",
  fb: "https://www.facebook.com/anushkahandicraft02/",
  indiamart: "https://www.indiamart.com/anushka-handicrafts-jaipur/",
} as const;
