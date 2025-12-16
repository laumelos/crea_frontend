import React from "react";
import type { AppProps } from "next/app";
import { ApprovalProvider } from "../context/ApprovalContext";
import { ApprovalPageProvider } from "../context/ApprovalPageContext";

import "@/app/globals.css";

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <ApprovalProvider>
      <ApprovalPageProvider>
        <Component {...pageProps} />
      </ApprovalPageProvider>
    </ApprovalProvider>
  );
}
