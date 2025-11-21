export default function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="w-full py-6 bg-red-950 text-white text-center mb-6">
      <h1 className="text-3xl font-bold uppercase tracking-wider">{title}</h1>
      {subtitle && <p className="text-white mt-2 text-xl">{subtitle}</p>}
    </header>
  );
}