import type { NavItem } from '../types/content';

/**
 * Navigation menu. `id` must match the section's id on the page.
 * Remove an item here to hide it from the menu (the section still renders).
 */
export const navigation: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];
