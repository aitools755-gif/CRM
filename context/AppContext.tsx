
import React, { createContext, useState, useContext, ReactNode } from 'react';
import { Customer } from '../types';
import { initialCustomers } from '../data/mockData';

interface AppContextType {
  customers: Customer[];
  addCustomer: (customer: Omit<Customer, 'id' | 'addedDate'>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);

  const addCustomer = (customerData: Omit<Customer, 'id' | 'addedDate'>) => {
    const newCustomer: Customer = {
      ...customerData,
      id: customers.length > 0 ? Math.max(...customers.map(c => c.id)) + 1 : 1,
      addedDate: new Date().toISOString().split('T')[0],
    };
    setCustomers(prevCustomers => [newCustomer, ...prevCustomers]);
  };

  return (
    <AppContext.Provider value={{ customers, addCustomer }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppContextProvider');
  }
  return context;
};
