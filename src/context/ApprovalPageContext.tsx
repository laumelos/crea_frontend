"use client";
import React, { createContext, useContext, useState, type ReactNode } from "react";

type PageType = "approval" | "history";

interface ApprovalPageContextProps {
  currentPage: PageType;
  setCurrentPage: (page: PageType) => void;
  currentRequestId?: number | null;
  setCurrentRequestId: (id: number | null) => void;
}

const ApprovalPageContext = createContext<ApprovalPageContextProps | undefined>(undefined);

export function ApprovalPageProvider({ children }: { children: ReactNode }) {
  const [currentPage, setCurrentPage] = useState<PageType>("approval");
  const [currentRequestId, setCurrentRequestId] = useState<number | null>(null);

  return (
    <ApprovalPageContext.Provider
      value={{
        currentPage,
        setCurrentPage,
        currentRequestId,
        setCurrentRequestId,
      }}
    >
      {children}
    </ApprovalPageContext.Provider>
  );
}

export function useApprovalPage() {
  const context = useContext(ApprovalPageContext);
  if (!context) throw new Error("useApprovalPage deve ser usado dentro de ApprovalPageProvider");
  return context;
}
