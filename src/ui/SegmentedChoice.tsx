export function SegmentedChoice({
  options,
  value,
  onSelect,
}: {
  options: { value: string; label: string; accessibleLabel?: string }[];
  value: string;
  onSelect: (value: string) => void;
}) {
  return (
    <>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          data-v={option.value}
          className={option.value === value ? "on" : undefined}
          aria-pressed={option.value === value}
          aria-label={option.accessibleLabel}
          onClick={() => onSelect(option.value === value ? "" : option.value)}
        >
          {option.label}
        </button>
      ))}
    </>
  );
}
