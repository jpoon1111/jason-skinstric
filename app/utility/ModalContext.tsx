"use client";

import React from 'react';

import { createContext, useContext, useState, ReactNode } from 'react';


//type script for interface
interface ModalContextType{
    isModalOpen: boolean;
    setModalOpen: (isOpen: boolean) => void;
}


const ModalContext = 
    createContext<ModalContextType>({
        isModalOpen: false,
        setModalOpen: () => {},
    });

export const ModalProvider: React.FC<{ children: ReactNode }> = ({
    children }) => {
        const [isModalOpen, setModalOpen] = useState(false);
    
        return (
            <ModalContext.Provider value= {{ isModalOpen, setModalOpen }}>
                {children}
            </ModalContext.Provider>
        );

    }

export const useModalContext = () => useContext(ModalContext);

