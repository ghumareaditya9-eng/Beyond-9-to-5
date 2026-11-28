import React, { createContext, useContext, useState } from 'react';

const BookingContext = createContext(null);

export const BookingProvider = ({ children }) => {
  const [selectedTrek, setSelectedTrek] = useState(null);
  const [selectedBatch, setSelectedBatch] = useState(null);
  const [travelerCount, setTravelerCount] = useState(1);
  const [lastConfirmedBooking, setLastConfirmedBooking] = useState(null);

  const initBooking = (trek, batch, count = 1) => {
    setSelectedTrek(trek);
    setSelectedBatch(batch);
    setTravelerCount(count);
  };

  const clearBooking = () => {
    setSelectedTrek(null);
    setSelectedBatch(null);
    setTravelerCount(1);
  };

  return (
    <BookingContext.Provider
      value={{
        selectedTrek,
        selectedBatch,
        travelerCount,
        lastConfirmedBooking,
        initBooking,
        setSelectedTrek,
        setSelectedBatch,
        setTravelerCount,
        setLastConfirmedBooking,
        clearBooking
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};
