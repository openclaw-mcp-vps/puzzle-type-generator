export default function Home() {
  const faqs = [
    {
      q: "What puzzle mechanics are included?",
      a: "Grid-based, logic deduction, pattern-matching, sequence, spatial, and constraint mechanics — with more added regularly."
    },
    {
      q: "Can I export the generated rulesets?",
      a: "Yes. Every generated puzzle type can be exported as a structured JSON ruleset or a human-readable design document."
    },
    {
      q: "Is there a free trial?",
      a: "You get 3 free puzzle generations before subscribing. No credit card required to try."
    }
  ];

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          Puzzle Design Tool
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Generate Novel Puzzle Types<br />
          <span className="text-[#58a6ff]">Algorithmically</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Combine grid, logic, pattern, and constraint mechanics to create unique puzzle types. Preview, tweak, and export rulesets in seconds.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Start Generating — $15/mo
        </a>
        <div className="mt-6 grid grid-cols-3 gap-4 text-center text-sm text-[#8b949e]">
          <div><span className="block text-white font-semibold text-xl">50+</span>Base Mechanics</div>
          <div><span className="block text-white font-semibold text-xl">∞</span>Combinations</div>
          <div><span className="block text-white font-semibold text-xl">JSON</span>Export Ready</div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$15</div>
          <div className="text-[#8b949e] mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited puzzle generations",
              "50+ base mechanics library",
              "JSON & document export",
              "Customizable parameters",
              "Priority support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
