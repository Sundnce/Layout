import { motion } from \"framer-motion\";

export default function PgLangFrameworkDeck() {
  return (
    <div className=\"min-h-screen bg-neutral-950 text-white p-10 font-sans space-y-32\">
      <section className=\"text-center h-screen flex flex-col justify-center\">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className=\"text-6xl font-bold tracking-tight mb-4\"
        >
          The pgLang Framework™
        </motion.h1>
        <p className=\"text-neutral-400 text-xl\">
          A Creative Compass for Art, Brand & World-Building
        </p>
      </section>

      <section className=\"h-screen flex flex-col justify-center\">
        <h2 className=\"text-5xl font-bold mb-8\">Pillar 1: Narrative Architecture</h2>
        <p className=\"text-neutral-400 text-xl max-w-3xl\">
          Every project must be structured as a compelling story arc: Beginning, Middle, End. Ensure the work evolves as a continuum — campaign → culture → legacy.
        </p>
      </section>

      <section className=\"h-screen flex flex-col justify-center\">
        <h2 className=\"text-5xl font-bold mb-8\">Pillar 2: Culture & Identity / World-Building</h2>
        <p className=\"text-neutral-400 text-xl max-w-3xl\">
          Root the work in authentic culture. Expand into a universe through symbols, visuals, and experiences that feel timeless and visionary.
        </p>
      </section>

      <section className=\"h-screen flex flex-col justify-center\">
        <h2 className=\"text-5xl font-bold mb-8\">Pillar 3: Purpose & Longevity</h2>
        <p className=\"text-neutral-400 text-xl max-w-3xl\">
          Projects must have integrity beyond trends. Align with purpose, demand craft excellence, and build for relevance years into the future.
        </p>
      </section>

      <section className=\"h-screen flex flex-col justify-center\">
        <h2 className=\"text-5xl font-bold mb-8\">Pillar 4: Multidisciplinary Ecosystem</h2>
        <p className=\"text-neutral-400 text-xl max-w-3xl\">
          Ideas should live across multiple mediums: film, photo, merch, digital, live. Each touchpoint connects into a coherent ecosystem.
        </p>
      </section>

      <section className=\"h-screen flex flex-col justify-center text-center\">
        <h2 className=\"text-5xl font-bold mb-10\">The 4-Filter Test</h2>
        <ul className=\"space-y-6 text-2xl text-neutral-300\">
          <li>✅ Story First (3-act arc, emotional journey)</li>
          <li>✅ Culture Real (authentic, symbolic, world-building)</li>
          <li>✅ Legacy Driven (purpose, craft, longevity)</li>
          <li>✅ Multi-Platform (ecosystem, scalability, ownership)</li>
        </ul>
      </section>

      <footer className=\"mt-20 text-center text-neutral-600 text-sm\">
        <p>© 2025 Sundnce Studios / FFAMM — Inspired by pgLang</p>
      </footer>
    </div>
  );
}
