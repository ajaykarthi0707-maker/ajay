// Placeholder shown while a section's content streams in from the database.
export default function SectionLoading({ label = "Loading…" }: { label?: string }) {
  return (
    <p aria-busy="true" aria-live="polite">
      {label}
    </p>
  );
}
