import Sidebar from "@/components/shared/layout/Sidebar";
import Footer from "@/components/shared/layout/Footer";
import { ApprovalPageProvider } from "@/context/ApprovalPageContext";
import { ApprovalProvider } from "@/context/ApprovalContext";
import { isAuthenticated } from "@/infra/http/auth"
import { redirect } from "next/navigation";

export default async function Privatelayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const auth = await isAuthenticated()

  if(!auth){
    return redirect("/")
  }

  return (
    <ApprovalPageProvider>
      <ApprovalProvider>
        <Sidebar />
        <div className="flex flex-col ml-16 md:ml-24 landscape:ml-0 h-screen max-h-screen w-full overflow-hidden">
          <section className="flex flex-col flex-1 min-h-0 overflow-y-auto p-6 px-6 md:px-8 lg:px-12 bg-primary-100 w-full">
            <main className="flex-1 min-h-0">{children}</main>
          </section>
          <Footer />
        </div>
      </ApprovalProvider>
    </ApprovalPageProvider>
  );
}