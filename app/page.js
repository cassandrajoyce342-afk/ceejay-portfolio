import Link from "next/link";

export default function HomePage() {
  return (
    <section className="flex flex-col-reverse md:flex-row items-center justify-between gap-10 py-6">
      
      <div className="space-y-5 text-center md:text-left max-w-xl">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight">
          Hii there, I’m Ceejay!
        </h1>
        <p className="text-base sm:text-lg opacity-90">
          Frontend Developer & Designer crafting delicate digital blooms
        </p>
        <div className="pt-3 flex flex-wrap items-center justify-center md:justify-start gap-4">
          <Link
            href="/projects"
            className="inline-block px-8 py-3.5 rounded-xl btn-sunlight text-[#483A23] font-medium shadow-sm hover:shadow-md hover:scale-[1.02] transition"
          >
            view my projects
          </Link>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3.5 rounded-xl btn-sunlight text-[#483A23] font-medium shadow-sm hover:shadow-md hover:scale-[1.02] transition"
          >
            view resume
          </a>
        </div>
      </div>

      <div className="w-64 h-64 sm:w-72 sm:h-72 rounded-2xl overflow-hidden border border-[#483A23]/30 shadow-md bg-[#FAF7C7] shrink-0">
        <img
          src="/avatar.jpg"
          alt="Ceejay avatar"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
}