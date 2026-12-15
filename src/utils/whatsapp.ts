export const WHATSAPP_NUMBER = '918237446575';
export const WHATSAPP_DISPLAY = '+91 8237446575';
export const SERVICE_CITIES = ['Ulhasnagar', 'Ambernath', 'Kalyan', 'Badlapur'] as const;
export type ServiceCity = (typeof SERVICE_CITIES)[number];

function formatReadableDate(isoDate?: string): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function buildWhatsAppMessage(
  vehicleName?: string,
  colorName?: string,
  pickupDate?: string,
  returnDate?: string,
  city?: string,
): string {
  const pickupStr = formatReadableDate(pickupDate);
  const returnStr = formatReadableDate(returnDate);

  const citySegment = city ? ` in ${city}` : '';
  const dateSegment = pickupStr
    ? returnStr
      ? ` from ${pickupStr} to ${returnStr}`
      : ` on ${pickupStr}`
    : '';

  if (vehicleName && colorName) {
    return `Hello Kumar Rentals, I am interested in booking the ${vehicleName} (${colorName})${citySegment}${dateSegment}. Please share availability and booking details.`;
  }
  if (vehicleName) {
    return `Hello Kumar Rentals, I am interested in booking the ${vehicleName}${citySegment}${dateSegment}. Please share availability and booking details.`;
  }
  return `Hello Kumar Rentals, I would like to inquire about vehicle availability${citySegment}${dateSegment}.`;
}

export function getWhatsAppBookingUrl(
  vehicleName?: string,
  colorName?: string,
  pickupDate?: string,
  returnDate?: string,
  city?: string,
): string {
  const message = buildWhatsAppMessage(vehicleName, colorName, pickupDate, returnDate, city);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
