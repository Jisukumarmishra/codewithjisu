const BELIEFS = [
  "Start before you're ready",
  "Go deep in one skill",
  "Network matters a lot",
  "Work With Smarter People",
  "Do hard things. Grow faster.",
  "Don't be too cheap to invest in yourself",
  "Obsession beats everything",
  "Big dreams. Bigger sacrifices.",
  "Follow the plan, not the mood.",
  "Live beyond others' opinions.",
  "Choose growth over comfort.",
  "Don't be afraid to do anything alone",
  // "Nothing stands between me and my dreams.",
  // "I am willing to sacrifice everything that comes between me and my dreams, including myself",
  "Use social media to build, not consume",
  "Don't wait for Perfect Time",
  "Time and health are the most valuable resources",
  // "Always be ready to sacrifice anything that comes between you and your goals",
  "In the end, everything is your choice",
  "If you don't fight for what you love, don't cry when you lose",
];

export default function BeliefsPage() {
  return (
    <section className="w-full px-6 py-16 sm:py-24 font-sans antialiased">
      <div className="max-w-[900px] mx-auto -my-10">
        <header className="mb-10">
          <h1 className="text-[20px] sm:text-[30px] lg:text-[50px] font-bold tracking-tight text-white leading-tight">
            Things I believe
          </h1>

          <p className="mt-4 text-[18px] sm:text-[22px] text-zinc-400 leading-relaxed">
            {BELIEFS.length} rules I try to live by. Short on purpose, so I
            remember them.
          </p>
        </header>
        <hr className="mb-12 h-px border-0 bg-white/10" />
        <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-12">
          {BELIEFS.map((rule, index) => (
            <li key={index} className="group flex flex-col gap-3">
              <span className="font-mono text-[15px] sm:text-[15px] font-medium leading-none text-blue-400">
                {String(index + 1).padStart(2, "0")}
              </span>

              <p className="text-[20px] sm:text-[20px] lg:text-[30px] font-semibold tracking-tight leading-snug text-zinc-100 transition-colors duration-150 group-hover:text-white">
                {rule}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
