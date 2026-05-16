type TagChipProps = {
  label: string;
  tone?: "paper" | "dark" | "warning";
};

export default function TagChip({ label, tone = "paper" }: TagChipProps) {
  return <span className={`tag-chip tag-${tone}`}>{label}</span>;
}
