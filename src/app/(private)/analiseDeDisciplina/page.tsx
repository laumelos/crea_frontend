import { Suspense } from "react";
import AnalisysSection from "@/pages/AnalisysSection";

export default function AnalisysPage() {
    return (
        <Suspense fallback={<div>Carregando...</div>}>
            <AnalisysSection />
        </Suspense>
    );
}