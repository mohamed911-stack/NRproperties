'use client';

import { createContext, useCallback, useContext, useState } from 'react';

interface EnquiryTarget {
  projectId?: string;
  projectTitle?: string;
  source?: 'modal' | 'contact' | 'project_detail';
}

interface EnquiryModalContextValue {
  isOpen: boolean;
  target: EnquiryTarget;
  openModal: (target?: EnquiryTarget) => void;
  closeModal: () => void;
}

const EnquiryModalContext = createContext<EnquiryModalContextValue>({
  isOpen: false,
  target: {},
  openModal: () => {},
  closeModal: () => {},
});

export function EnquiryModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [target, setTarget] = useState<EnquiryTarget>({});

  const openModal = useCallback((nextTarget?: EnquiryTarget) => {
    setTarget(nextTarget ?? {});
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <EnquiryModalContext.Provider value={{ isOpen, target, openModal, closeModal }}>
      {children}
    </EnquiryModalContext.Provider>
  );
}

export function useEnquiryModal() {
  return useContext(EnquiryModalContext);
}

