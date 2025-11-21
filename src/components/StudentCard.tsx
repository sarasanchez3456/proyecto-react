import { Card, CardContent } from "@/components/ui/card";

export default function StudentCard() {
  return (
    <Card className="w-full max-w-lg shadow-2xl border-t-4 border-red-950 bg-gradient-to-br from-black to-red-950">
      <CardContent className="p-6">
        <div className="w-full">
          <div className="rounded-xl shadow-2xl overflow-hidden border-2 border-slate-200">
            <video
              className="w-full h-auto"
              src="/avatar.mp4"
              loop
              autoPlay
              muted
              playsInline></video>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}