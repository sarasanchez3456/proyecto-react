import { Button } from "@/components/ui/button";
import ImageWrapper from "@/components/ImageWrapper";
import Link from "next/link";

export default function BucaramangaPage() {
  return (
    <div className="min-h-screen bg-lime-50 pb-10">
      <div className="w-full bg-lime-700 text-white p-12 text-center">
        <h1 className="text-4xl font-bold uppercase tracking-widest">Bucaramanga</h1>
        <p className="mt-2 text-lime-200">La Ciudad de los Parques</p>
      </div>
      
      <div className="max-w-4xl mx-auto p-6 grid md:grid-cols-2 gap-8 -mt-8 relative">
        {/* Columna Izquierda: Imagen y Descripción */}
        <div className="space-y-6">
            <ImageWrapper src="/img/bucaramanga.jpg" alt="Bucaramanga" aspectRatio="square" className="shadow-lg" />
            
            <div className="bg-white p-6 rounded-lg shadow">
                <p className="text-gray-700 leading-relaxed">
                  Bucaramanga es la capital de Santander, destacada por su abundante vegetación urbana. Es un centro comercial e industrial conocido por su calidad de vida y su cercanía a paisajes naturales impresionantes.
                </p>
                <div className="mt-4 border-t pt-3">
                    <span className="font-bold text-lime-800">Población:</span> 581,000 habitantes.
                </div>
            </div>
        </div>

        {/* Columna Derecha: Atractivos */}
        <div className="space-y-4 pt-8 md:pt-0">
            <h2 className="text-3xl font-bold text-lime-700">Lugares para Visitar</h2>
            <div className="p-4 border-l-4 border-lime-500 bg-white shadow rounded-lg">
                <h3 className="font-bold text-lg text-lime-900">1. Ecoparque Cerro del Santísimo</h3>
                <p className="text-gray-600 mt-1">Imponente escultura con la mejor vista de la ciudad y teleférico.</p>
            </div>
            <div className="p-4 border-l-4 border-lime-500 bg-white shadow rounded-lg">
                <h3 className="font-bold text-lg text-lime-900">2. Cañón del Chicamocha</h3>
                <p className="text-gray-600 mt-1">Uno de los cañones más grandes del mundo, ideal para deportes de aventura.</p>
            </div>
            
            <div className="pt-6">
                <Button asChild variant="secondary" className="bg-lime-600 hover:bg-lime-800 text-white">
                    <Link href="/proyecto/ciudades">← Ir al Listado</Link>
                </Button>
            </div>
        </div>
      </div>
    </div>
  );
}