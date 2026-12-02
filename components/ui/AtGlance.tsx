import Odometer from "@/components/motion/Odometer";

export default function AtGlance({ items }: { items: { value: string; label: string }[] }) {
  return (
    <div className="mt-8 grid grid-cols-2 gap-4 border-y border-line py-8 sm:grid-cols-4">
      {items.map((item) => (
        <div key={item.label}>
          <Odometer value={item.value} className="text-2xl text-ink md:text-3xl" />
          <p className="mt-1 text-xs text-muted">{item.label}</p>
        </div>
      ))}
    </div>
  );
}
