import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ImageWrapper from "./ImageWrapper";

export default function CityCard({ nombre, slug, img }: { nombre: string, slug: string, img: string }) {
  return (
    <Card className="overflow-hidden hover:shadow-xl transition-all duration-300">
      <ImageWrapper src={img} alt={nombre} aspectRatio="video" className="rounded-b-none" />
      <CardHeader>
        <CardTitle className="text-center">{nombre}</CardTitle>
      </CardHeader>
      <CardFooter>
        <Button asChild className="w-full bg-black hover:bg-gray-800 text-white">
          <Link href={`/proyecto/ciudades/${slug}`}>Ver Destino</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}