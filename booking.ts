const calendar = "https://glowup-salon-bhopal.cleanprimrose2.chatgpt.site/";

export function bookingUrl(service?: string) {
  const url = new URL(calendar);
  if (service) url.searchParams.set("service", service);
  url.hash = "book";
  return url.href;
}
