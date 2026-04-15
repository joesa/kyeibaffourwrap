type Props = {
  value: string;
  label: string;
};

export function StatCard({ value, label }: Props) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
      <div className="text-2xl font-semibold text-white sm:text-3xl">{value}</div>
      <div className="mt-1 text-sm text-zinc-400">{label}</div>
    </div>
  );
}
