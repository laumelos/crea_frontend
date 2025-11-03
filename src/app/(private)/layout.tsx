import Sidebar from "@/components/shared/layout/Sidebar";
import Footer from "@/components/shared/layout/Footer"
export default function Privatelayout({
    children,
}:Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
        <Sidebar />
        <div className="flex flex-col h-screen space-between flex-1 ">
          <section className='flex flex-col flex-1 overflow-y-auto py-8 px-12 bg-primary-100'>
            <main className="flex-1 p-6">{children}</main>
          </section>
            <Footer/>
        </div>
        </>
        
    )
}