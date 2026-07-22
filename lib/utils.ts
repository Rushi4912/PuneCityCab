export function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function formatPhone(phone: string): string {
  return phone.replace(/^\+91/, "+91 ").replace(/(\d{5})(\d{5})/, "$1 $2");
}

export function getWhatsAppUrl(phone: string, message?: string): string {
  const clean = phone.replace(/\D/g, "");
  const msg = message
    ? encodeURIComponent(message)
    : encodeURIComponent(
        "Hello, I would like to book a cab from Pune City Cab."
      );
  return `https://wa.me/${clean}?text=${msg}`;
}
