import React, { createContext, useContext, useState, useEffect } from 'react';
import { EnquirySubmission, HeroConfig } from '../types';
import { defaultHeroConfig } from '../data/tours';

interface EnquiryContextType {
  submissions: EnquirySubmission[];
  addSubmission: (submission: Omit<EnquirySubmission, 'id' | 'createdAt'>) => void;
  subscribers: string[];
  addSubscriber: (email: string) => boolean;
  heroConfig: HeroConfig;
  updateHeroConfig: (config: Partial<HeroConfig>) => void;
  selectedTourForEnquiry: string | null;
  setSelectedTourForEnquiry: (tourId: string | null) => void;
  showDevModal: boolean;
  setShowDevModal: (show: boolean) => void;
}

const EnquiryContext = createContext<EnquiryContextType | undefined>(undefined);

export const EnquiryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [submissions, setSubmissions] = useState<EnquirySubmission[]>(() => {
    try {
      const saved = localStorage.getItem('kenya_safari_enquiries');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [subscribers, setSubscribers] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('kenya_safari_subscribers');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [heroConfig, setHeroConfig] = useState<HeroConfig>(() => {
    try {
      const saved = localStorage.getItem('kenya_safari_hero_config');
      return saved ? JSON.parse(saved) : defaultHeroConfig;
    } catch {
      return defaultHeroConfig;
    }
  });

  const [selectedTourForEnquiry, setSelectedTourForEnquiry] = useState<string | null>(null);
  const [showDevModal, setShowDevModal] = useState<boolean>(false);

  useEffect(() => {
    try {
      localStorage.setItem('kenya_safari_enquiries', JSON.stringify(submissions));
    } catch (e) {
      console.error(e);
    }
  }, [submissions]);

  useEffect(() => {
    try {
      localStorage.setItem('kenya_safari_subscribers', JSON.stringify(subscribers));
    } catch (e) {
      console.error(e);
    }
  }, [subscribers]);

  useEffect(() => {
    try {
      localStorage.setItem('kenya_safari_hero_config', JSON.stringify(heroConfig));
    } catch (e) {
      console.error(e);
    }
  }, [heroConfig]);

  const addSubmission = (sub: Omit<EnquirySubmission, 'id' | 'createdAt'>) => {
    const newSub: EnquirySubmission = {
      ...sub,
      id: 'ENQ-' + Math.random().toString(36).substring(2, 9).toUpperCase(),
      createdAt: new Date().toISOString()
    };
    setSubmissions((prev) => [newSub, ...prev]);
  };

  const addSubscriber = (email: string): boolean => {
    const clean = email.trim().toLowerCase();
    if (!clean || subscribers.includes(clean)) {
      return false;
    }
    setSubscribers((prev) => [...prev, clean]);
    return true;
  };

  const updateHeroConfig = (config: Partial<HeroConfig>) => {
    setHeroConfig((prev) => ({ ...prev, ...config }));
  };

  return (
    <EnquiryContext.Provider
      value={{
        submissions,
        addSubmission,
        subscribers,
        addSubscriber,
        heroConfig,
        updateHeroConfig,
        selectedTourForEnquiry,
        setSelectedTourForEnquiry,
        showDevModal,
        setShowDevModal,
      }}
    >
      {children}
    </EnquiryContext.Provider>
  );
};

export const useEnquiry = () => {
  const context = useContext(EnquiryContext);
  if (!context) {
    throw new Error('useEnquiry must be used within an EnquiryProvider');
  }
  return context;
};
