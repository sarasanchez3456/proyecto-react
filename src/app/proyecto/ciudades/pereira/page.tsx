import { Button } from "@/components/ui/button";
import ImageWrapper from "@/components/ImageWrapper";
import Link from "next/link";
import { Card, CardContent, CardTitle } from "@/components/ui/card";

export default function PereiraPage() {
  return (
    <div className="min-h-screen bg-amber-50 pb-10 font-sans">
      <div className="w-full p-10 text-center bg-amber-900 text-white">
        <h1 className="text-5xl font-extrabold">PEREIRA</h1>
        <p className="text-amber-300 mt-1">Capital del Eje Cafetero</p>
      </div>

      <div className="max-w-3xl mx-auto px-4 -mt-8 relative">
        <Card className="shadow-2xl border-t-4 border-amber-600">
            <CardContent className="p-6">
                <ImageWrapper src="/img/pereira.jpeg" alt="Pereira" aspectRatio="wide" className="mb-6 rounded-md" />
                
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Pereira es una ciudad vibrante y dinámica, centro neurálgico del Eje Cafetero. Su economía se basa en la producción de café y servicios. Es conocida por su desarrollo y su entorno natural.
                </p>
                
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-amber-100 p-4 rounded">
                        <h3 className="font-bold text-amber-800">Población</h3>
                        <p>477,000 habitantes</p>
                    </div>
                    <div className="bg-amber-100 p-4 rounded">
                        <h3 className="font-bold text-amber-800">Atractivo Clave</h3>
                        <p>Bioparque Ukumarí</p>
                    </div>
                </div>

                <div className="mt-4 p-4 border-2 border-dashed border-amber-300 rounded">
                    <CardTitle className="text-amber-800 text-xl mb-2">Otro Punto de Interés</CardTitle>
                    <p>Plaza de Bolívar (Estatua del Bolívar Desnudo).</p>
                </div>

                <div className="mt-8 text-center">
                    <Button asChild className="bg-amber-600 hover:bg-amber-700">
                        <Link href="/proyecto/ciudades">Regresar a Destinos</Link>
                    </Button>
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}