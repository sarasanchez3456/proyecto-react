import { Button } from "@/components/ui/button";
import ImageWrapper from "@/components/ImageWrapper";
import Link from "next/link";
import { Card } from "@/components/ui/card";

export default function CartagenaPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 to-orange-200 pb-10">
      <div className="max-w-4xl mx-auto px-4 py-8">
        
        <h1 className="text-center text-5xl font-extrabold text-orange-900 mb-6">CARTAGENA DE INDIAS</h1>
        
        <div className="relative mb-8 shadow-2xl border-b-8 border-orange-500">
          <ImageWrapper src="/img/cartagena.avif" alt="Cartagena Muralla" aspectRatio="wide" className="rounded-none" />
        </div>

        <Card className="p-6 bg-white shadow-xl">
            <h2 className="text-3xl font-bold text-orange-800 border-b pb-2 mb-4">La Heroica</h2>
            <p className="text-gray-700 mb-6">
              Joya del Caribe colombiano, Cartagena es famosa por su arquitectura colonial, sus murallas históricas y sus playas. Es un importante centro turístico y un sitio de Patrimonio Mundial de la UNESCO. 
            </p>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                    <h3 className="text-lg font-bold text-orange-700">Datos Clave</h3>
                    <ul className="list-disc list-inside space-y-1">
                        <li>**Población:** 1,028,000 habitantes.</li>
                    </ul>
                </div>

                <div className="space-y-3">
                    <h3 className="text-lg font-bold text-orange-700">Atracciones Imperdibles </h3>
                    <ul className="list-disc list-inside space-y-1">
                        <li>Castillo San Felipe de Barajas</li>
                        <li>Ciudad Amurallada (Centro Histórico)</li>
                    </ul>
                </div>
            </div>

            <div className="mt-8 text-center">
                <Button asChild className="bg-orange-600 hover:bg-orange-700 rounded-full px-8">
                    <Link href="/proyecto/ciudades">Descubrir más Ciudades</Link>
                </Button>
            </div>
        </Card>
      </div>
    </div>
  );
}