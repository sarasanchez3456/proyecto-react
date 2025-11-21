import { Button } from "@/components/ui/button";
import  ImageWrapper  from "@/components/ImageWrapper";
import Link from "next/link";

export default function CaliPage() {
  return (
    // Fondo de color suave para Cali
    <div className="min-h-screen bg-red-50 pb-12 font-serif">
      <div className="max-w-4xl mx-auto p-6">
        
        {/* Título y Decoración */}
        <div className="text-center py-8">
          <h1 className="text-6xl font-black text-red-700">CALI</h1>
          <p className="text-2xl mt-2 text-gray-700 italic">La Capital Mundial de la Salsa</p>
          <div className="w-16 h-1 bg-red-500 mx-auto mt-4"></div>
        </div>

        {/* Imagen principal */}
        <div className="mb-8 border-4 border-white shadow-xl">
          <ImageWrapper src="/img/cali.avif" alt="Cali Panorámica" aspectRatio="wide" className="rounded-none" />
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg">
          <p className="text-gray-700 mb-6 leading-relaxed">
            Cali, en el Valle del Cauca, es conocida por su ritmo vibrante, su calidez humana y su papel como epicentro de la salsa. Es un centro económico, cultural y deportivo clave en el suroccidente colombiano.
          </p>

          <div className="grid md:grid-cols-3 gap-6 text-center">
            {/* Dato de Población */}
            <div className="bg-red-100 p-4 rounded-lg">
              <h3 className="text-sm font-bold text-red-700 uppercase">Población</h3>
              <p className="text-xl mt-1">2,228,000 hab.</p>
            </div>
            
            {/* Atractivo 1 */}
            <div className="bg-gray-100 p-4 rounded-lg">
              <h3 className="text-sm font-bold text-red-700 uppercase">Atractivo 1</h3>
              <p className="text-xl mt-1">Cristo Rey</p>
            </div>

            {/* Atractivo 2 */}
            <div className="bg-gray-100 p-4 rounded-lg">
              <h3 className="text-sm font-bold text-red-700 uppercase">Atractivo 2</h3>
              <p className="text-xl mt-1">Barrio San Antonio</p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Button asChild size="lg" className="bg-red-600 hover:bg-red-700">
              <Link href="/proyecto/ciudades">Volver al Directorio</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}