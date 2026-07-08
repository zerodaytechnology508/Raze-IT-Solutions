import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const SITE = {
  name: "Raze IT Solutions",
  url: "https://razeitsolutions.com",
  tagline: "Engineering digital experiences that outperform.",
  email: "hello@razeitsolutions.com",
  phone: "+92 300 0000000",
  whatsapp: "https://wa.me/923000000000",
  address: "Gulberg III, Lahore, Pakistan",
};
