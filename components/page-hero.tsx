type Props = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: Props) {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.06] bg-[#0E1014]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(199,255,77,0.12),transparent_26%),radial-gradient(circle_at_top_right,rgba(92,169,255,0.1),transparent_22%)]" />
      <div className="shell relative py-12 sm:py-16 lg:py-20">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-8 text-zinc-400 sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
