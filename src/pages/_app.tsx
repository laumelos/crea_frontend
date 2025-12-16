import type { AppProps } from "next/app";
import { ApprovalPageProvider } from "@/context/ApprovalPageContext";
import "@/app/globals.css";

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <ApprovalPageProvider>
      <Component {...pageProps} />
    </ApprovalPageProvider>
  );
}


