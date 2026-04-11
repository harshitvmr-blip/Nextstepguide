
import React, { createContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { Booking } from '../types';
import { mockBookings } from '../data/mockData'; // Import initial mock data

interface BookingsContextType {
  bookings: Booking[];
  addBooking: (counselorName: string, date: string, time: string) => void;
  cancelBooking: (bookingId: string) => void;
  loadingBookings: boolean;
  errorBookings: string | null;
}

export const BookingsContext = createContext<BookingsContextType | undefined>(undefined);

export const BookingsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loadingBookings, setLoadingBookings] = useState(true);
  const [errorBookings, setErrorBookings] = useState<string | null>(null);

  // Load bookings from localStorage on initial mount
  useEffect(() => {
    try {
      const savedBookings = localStorage.getItem('userBookings');
      if (savedBookings) {
        setBookings(JSON.parse(savedBookings));
      } else {
        // If no saved bookings, use mock data as initial state
        setBookings(mockBookings);
      }
    } catch (e) {
      console.error("Failed to load bookings from localStorage", e);
      setErrorBookings("Failed to load your bookings. Using default data.");
      setBookings(mockBookings); // Fallback to mock data
    } finally {
      setLoadingBookings(false);
    }
  }, []);

  // Save bookings to localStorage whenever they change
  useEffect(() => {
    if (!loadingBookings) { // Only save after initial load is complete
      localStorage.setItem('userBookings', JSON.stringify(bookings));
    }
  }, [bookings, loadingBookings]);


  const addBooking = useCallback((counselorName: string, date: string, time: string) => {
    const newBooking: Booking = {
      id: `b${Date.now()}-${Math.random().toString(36).substring(2, 9)}`, // Unique ID
      counselorName,
      date,
      time,
      status: 'Confirmed',
    };
    setBookings((prev) => [...prev, newBooking]);
  }, []);

  const cancelBooking = useCallback((bookingId: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
  }, []);

  return (
    <BookingsContext.Provider value={{ bookings, addBooking, cancelBooking, loadingBookings, errorBookings }}>
      {children}
    </BookingsContext.Provider>
  );
};

export const useBookings = () => {
  const context = React.useContext(BookingsContext);
  if (context === undefined) {
    throw new Error('useBookings must be used within a BookingsProvider');
  }
  return context;
};
