import { Button } from "@/components/ui/button";
import StudentCard from "@/components/StudentCard";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-black to-red-950 gap-8 p-4 py-10">
      <StudentCard />
      <Button asChild size="lg" className="bg-black hover:bg-gray-800 text-white text-lg px-8">
        <Link href="/proyecto">Ingresar al Directorio</Link>
      </Button>

      <p className="text-sm text-pink-200 mt-4">
        SENA - Centro de Tecnología de la Manufactura Avanzada
      </p>
    </main>
  );
}