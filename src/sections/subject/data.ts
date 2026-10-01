import {
  BookOpen,
  Gamepad2,
} from "lucide-react";

export const dashboardItems = [
  {
    title: "Learning",
    description: "Explore learning activities",
    slug: "learning",
    icon: BookOpen,
    color: "blue",
  },
  {
    title: "Games",
    description: "Explore educational games",
    slug: "games",
    icon: Gamepad2,
    color: "green",
  },
] as const;