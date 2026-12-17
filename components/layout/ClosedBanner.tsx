/** Site-wide strip: Tarnshire is not trading and takes no bookings. */
export function ClosedBanner() {
  return (
    <div
      role="note"
      className="bg-[var(--color-mineral-deep)] text-[var(--color-bone)] text-center px-4 py-2.5"
      style={{ fontSize: "var(--text-body-sm)", lineHeight: 1.5 }}
    >
      Tarnshire is not taking bookings at the moment.
    </div>
  );
}
