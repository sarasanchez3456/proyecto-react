import PageHeader from "@/components/PageHeader";
import GridContainer from "@/components/GridContainer";
import CityCard from "@/components/CityCard";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const ciudades = [
  { nombre: "Medellín", slug: "medellin", img: "/img/medellin.webp" },
  { nombre: "Bogotá", slug: "bogota", img: "/img/bogota.png" },
  { nombre: "Cali", slug: "cali", img: "/img/cali.avif" },
  { nombre: "Cartagena", slug: "cartagena", img: "/img/cartagena.avif" },
  { nombre: "Bucaramanga", slug: "bucaramanga", img: "/img/bucaramanga.jpg" },
  { nombre: "Pereira", slug: "pereira", img: "/img/pereira.jpeg" },
];

export default function CiudadesList() {
  return (
    <div className="min-h-screen bg-slate-50 pb-10">
      <PageHeader title="Nuestras Ciudades" />
      
      <GridContainer>
        {ciudades.map((c) => (
          <CityCard key={c.slug} {...c} />
        ))}
      </GridContainer>

      {/* Botón para volver a /proyecto */}
      <div className="flex justify-center mt-10">
        <Button asChild size="lg" variant="outline">
          <Link href="/proyecto">← Volver al Proyecto</Link>
        </Button>
      </div>
    </div>
  );
}