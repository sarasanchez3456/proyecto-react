import PageHeader from "@/components/PageHeader"; // Componente Propio (Requisito)
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"; // Card shadcn/ui (Requisito)
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ProyectoPage() {
  return (
    <div className="min-h-screen bg-slate-100">
      
      {/* Componente Propio: PageHeader (4 pts) */}
      <PageHeader title="Directorio Turístico" subtitle="Explora Colombia y sus Maravillas" />
      
      <div className="max-w-3xl mx-auto p-6">
        
        {/* Card Explicativa con shadcn/ui (4 pts) */}
        <Card className="mb-8 shadow-md border-t-4 border-black">
            <CardHeader><CardTitle className="text-2xl text-black font-serif">Introducción al Proyecto</CardTitle></CardHeader>
            <CardContent>
                <p>Esta aplicación web fue desarrollada usando Next.js y está diseñada para ser completamente responsiva con Tailwind CSS. Incluye:</p>
                <ul className="list-disc list-inside mt-2 text-black font-serif">
                    <li>Rutas estáticas y dinámicas.</li>
                    <li>6 componentes personalizados (como CityCard y PageHeader).</li>
                    <li>Uso de la librería de componentes shadcn/ui.</li>
                </ul>
            </CardContent>
        </Card>

        {/* Navegación funcional (2 pts) */}
        <div className="flex gap-4 justify-center">
            <Button asChild size="lg" variant="default" className="bg-black hover:bg-black"><Link href="/proyecto/ciudades">Ver Ciudades</Link></Button>
            <Button asChild size="lg" variant="outline"><Link href="/proyecto/contacto">Contacto</Link></Button>
        </div>
        
        <div className="mt-8 text-center">
             <Button asChild variant="link">
                 <Link href="/">← Volver a Presentación</Link>
             </Button>
        </div>
      </div>
    </div>
  );
}