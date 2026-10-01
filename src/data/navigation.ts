export interface NavigationItem {
  label: string;
  href: string;
}

export const navigation: NavigationItem[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Learning",
    href: "/learning",
  },
  {
    label: "Games",
    href: "/games",
  },
  {
    label: "Blog",
    href: "/blog",
  },
];