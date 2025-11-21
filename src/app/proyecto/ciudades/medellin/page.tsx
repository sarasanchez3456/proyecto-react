import { Button } from "@/components/ui/button";
import ImageWrapper from "@/components/ImageWrapper";
import Link from "next/link";

export default function MedellinPage() {
  return (
    <div className="min-h-screen bg-emerald-50 pb-10">
      <div className="w-full h-64 relative">
         <ImageWrapper src="/img/medellin.webp" alt="Medellín" aspectRatio="wide" className="h-full rounded-none" />
         <h1 className="absolute bottom-4 left-4 text-5xl font-bold text-white drop-shadow-md">MEDELLÍN</h1>
      </div>

      <div className="max-w-4xl mx-auto p-6 mt-6 bg-white rounded-lg shadow-md">
        <p className="text-lg mb-4 italic">"La Ciudad de la Eterna Primavera"</p>
        <p className="mb-6">
          Medellín es la capital de Antioquia, famosa por su clima, su gente amable y su sistema de metro. Un centro de innovación y cultura.
        </p>
        
        <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-emerald-100 p-4 rounded">
                <h3 className="font-bold text-emerald-800">Población</h3>
                <p>2,569,000 habitantes</p>
            </div>
            <div className="bg-emerald-100 p-4 rounded">
                <h3 className="font-bold text-emerald-800">Atractivos</h3>
                <ul className="list-disc pl-5">
                    <li>Comuna 13 (Graffitour)</li>
                    <li>Parque Arví</li>
                </ul>
            </div>
        </div>
        <Button asChild><Link href="/proyecto/ciudades">Volver al Directorio</Link></Button>
      </div>
    </div>
  );
}