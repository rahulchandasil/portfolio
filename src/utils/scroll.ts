/**
 * Smoothly scrolls to a section by id, offsetting for the sticky navbar height.
 */
export function scrollToSection(id: string, offset = 80): void {
  const element = document.getElementById(id);
  if (!element) return;

  const top = element.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: "smooth" });
}
