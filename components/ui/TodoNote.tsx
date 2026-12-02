// Visible flag for facts Rizki still needs to fill in or confirm — dashed
// amber box so it reads as a dev note, not end-user copy, while staying
// on the live page until he resolves it.
export default function TodoNote({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-4 rounded-card border border-dashed border-amber-500/50 bg-amber-500/5 p-4 text-sm text-ink">
      {children}
    </div>
  );
}
