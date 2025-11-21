import { Button } from "@/components/ui/button";
import ImageWrapper from "@/components/ImageWrapper";
import Link from "next/link";

export default function BogotaPage() {
  return (
    // Estilo con fondo oscuro y colores serios (gris/rojo) para cumplir con el estilo diferente
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans">
      <div className="container mx-auto px-4 py-12">
        
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          
          {/* Columna Texto (Izquierda) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border-l-4 border-red-600 pl-6">
              <h1 className="text-6xl font-black text-white uppercase leading-none">
                Bogo<br/><span className="text-red-500">tá</span> D.C.
              </h1>
              <p className="mt-4 text-slate-400 text-lg">Capital de la República de Colombia</p>
            </div>
            
            <p className="text-lg leading-relaxed text-slate-300">
              Es el centro político, económico y cultural más importante del país. Ubicada a 2.600 metros sobre el nivel del mar, Bogotá ofrece una mezcla única de arquitectura colonial y modernos rascacielos. 
            </p>
            
            <div className="border border-slate-700 p-4">
              <h3 className="text-red-500 font-bold uppercase tracking-widest mb-2 text-sm">Datos Clave</h3>
              <p className="text-2xl font-mono">7,900,000 habitantes </p>
            </div>

            <Button asChild variant="outline" className="border-slate-500 text-slate-300 hover:bg-red-900 hover:text-white mt-4">
              <Link href="/proyecto/ciudades">← Regresar al Directorio</Link>
            </Button>
          </div>

          {/* Columna Visual (Derecha) */}
          <div className="lg:col-span-7 space-y-6">
            <ImageWrapper src="/img/bogota.png" alt="Monserrate" aspectRatio="video" className="rounded-none shadow-2xl border border-slate-700" />
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800 p-4 hover:bg-slate-700 transition-colors">
                <h4 className="font-bold text-white text-lg">Cerro de Monserrate </h4>
              </div>
              <div className="bg-slate-800 p-4 hover:bg-slate-700 transition-colors">
                <h4 className="font-bold text-white text-lg">Museo del Oro </h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}