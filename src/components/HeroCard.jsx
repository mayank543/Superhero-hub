export default function HeroCard({ hero }) {
  return (
    <div
      className="p-6 rounded-lg shadow-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
      style={{ backgroundColor: hero.themeColor }}
    >
      <h2 className="text-2xl font-bold text-white">{hero.name}</h2>
      <p className="opacity-75 text-white">{hero.tagline}</p>
    </div>
  );
}