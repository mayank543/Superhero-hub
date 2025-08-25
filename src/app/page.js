import Link from "next/link";
import heroesData from "@/data/heroesData";
import HeroCard from "@/components/HeroCard";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-10 p-10">
      <h1 className="text-4xl font-bold">Superhero Hub</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {heroesData.map((hero) => (
          <Link key={hero.id} href={`/heroes/${hero.id}`}>
            <HeroCard hero={hero} />
          </Link>
        ))}
      </div>
    </main>
  );
}