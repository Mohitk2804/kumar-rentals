import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

export interface BookingRequest {
  vehicleName?: string;
  colorName?: string;
}

interface BookingContextValue {
  request: BookingRequest | null;
  openBooking: (req?: BookingRequest) => void;
  closeBooking: () => void;
}

const BookingContext = createContext<BookingContextValue>({
  request: null,
  openBooking: () => {},
  closeBooking: () => {},
});

export function BookingProvider({ children }: { children: ReactNode }) {
  const [request, setRequest] = useState<BookingRequest | null>(null);

  const openBooking = (req: BookingRequest = {}) => setRequest(req);
  const closeBooking = () => setRequest(null);

  return (
    <BookingContext.Provider value={{ request, openBooking, closeBooking }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  return useContext(BookingContext);
}
