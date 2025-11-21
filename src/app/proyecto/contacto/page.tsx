import  PageHeader  from "@/components/PageHeader";
import  SectionTitle  from "@/components/SectionTitle";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ContactoPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader title="Contáctanos" />
      <div className="max-w-md mx-auto p-6 bg-white shadow-lg rounded-lg mt-6">
        <SectionTitle title="Formulario" />
        <form className="space-y-4">
            <div><label>Nombre</label><Input placeholder="Tu nombre" /></div>
            <div><label>Correo</label><Input type="email" placeholder="tucorreo@ejemplo.com" /></div>
            <div><label>Mensaje</label><Textarea placeholder="Escribe aquí..." /></div>
            <Button className="w-full bg-black hover:bg-yellow-600">Enviar</Button>
        </form>
        
        {/* Botón para volver */}
        <div className="mt-6 text-center">
          <Button asChild variant="outline" className="border-gray-300 hover:bg-gray-100">
            <Link href="/proyecto">← Volver al Proyecto</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}