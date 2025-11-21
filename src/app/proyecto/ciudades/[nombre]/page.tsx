import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default async function DynamicPage({ params }: { params: Promise<{ nombre: string }> }) {
  const { nombre } = await params; 
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-200">
      <Card className="w-96">
        <CardHeader><CardTitle className="capitalize">Ciudad: {nombre}</CardTitle></CardHeader>
        <CardContent>
          <p className="mb-4 text-gray-600">Esta es una página generada dinámicamente. No contiene datos reales.</p>
          <Button asChild variant="outline"><Link href="/proyecto/ciudades">Regresar</Link></Button>
        </CardContent>
      </Card>
    </div>
  );
}