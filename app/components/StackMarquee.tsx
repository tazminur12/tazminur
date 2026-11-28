const stack = [
  "Next.js",
  "React",
  "TypeScript",
  "NestJS",
  "Node.js",
  "PostgreSQL",
  "Prisma",
  "MongoDB",
  "Redis",
  "Stripe",
  "Supabase",
  "Tailwind CSS",
  "Cloudflare R2",
  "Vercel",
  "Railway",
];

export default function StackMarquee() {
  const row = [...stack, ...stack];

  return (
    <section className="portfolio-marquee" aria-label="Technology stack">
      <div className="portfolio-marquee-track">
        {row.map((item, index) => (
          <span key={`${item}-${index}`}>
            {item}
            <span aria-hidden="true"> · </span>
          </span>
        ))}
      </div>
    </section>
  );
}
