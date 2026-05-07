import { Scissors, Wind, Droplet, Sparkles, Smile, User } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface Service {
  name: string;
  price: string;
  duration: string;
  icon: LucideIcon;
  image: string;
}

export const services: Service[] = [
  {
    name: "Classic Haircut",
    price: "R35",
    duration: "35 MINS",
    icon: Scissors,
    image:
      "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Beard Trim & Shape",
    price: "R25",
    duration: "25 MINS",
    icon: Wind,
    image:
      "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Hot Shave",
    price: "R40",
    duration: "45 MINS",
    icon: Droplet,
    image:
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Haircut & Beard Combo",
    price: "R55",
    duration: "60 MINS",
    icon: Sparkles,
    image:
      "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Chiskop",
    price: "R25",
    duration: "30 MINS",
    icon: Smile,
    image:
      "https://images.unsplash.com/photo-1596728325488-58c87691e9af?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Sk Haircut",
    price: "R28",
    duration: "30 MINS",
    icon: User,
    image:
      "https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=800&auto=format&fit=crop",
  },
];
