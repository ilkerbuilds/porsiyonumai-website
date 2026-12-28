import React, { createContext, useCallback, useContext, useState } from 'react';
import type { CtaLocation } from '../config';

interface WaitlistContextValue {
  isOpen: boolean;
  sourceLocation: CtaLocation;
  openWaitlist: (location: CtaLocation) => void;
  closeWaitlist: () => void;
}

const WaitlistContext = createContext<WaitlistContextValue>({
  isOpen: false,
  sourceLocation: 'hero',
  openWaitlist: () => {},
  closeWaitlist: () => {},
});

export function WaitlistProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [sourceLocation, setSourceLocation] = useState<CtaLocation>('hero');

  const openWaitlist = useCallback((location: CtaLocation) => {
    setSourceLocation(location);
    setIsOpen(true);
  }, []);

  const closeWaitlist = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <WaitlistContext.Provider value={{ isOpen, sourceLocation, openWaitlist, closeWaitlist }}>
      {children}
    </WaitlistContext.Provider>
  );
}

export function useWaitlist() {
  return useContext(WaitlistContext);
}
