type Props = {
  item: {
    title: string;
    blurb: string;
    image: string;
    tag: string;
  };
};

export function ServiceCard({ item }: Props) {
  return (
    <div className="group overflow-hidden rounded-[28px] border border-white/10 bg-[#17191D] shadow-deep">
      <div className="relative h-64 overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
        <div className="absolute left-5 top-5 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-xs font-medium text-white backdrop-blur">
          {item.tag}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold text-white">{item.title}</h3>
        <p className="mt-3 text-sm leading-7 text-zinc-400">{item.blurb}</p>
        <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-lime group-hover:gap-3">
          Request pricing
        </div>
      </div>
    </div>
  );
}
