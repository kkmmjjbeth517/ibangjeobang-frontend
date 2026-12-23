type Props = { id: string; className: string; label: string; options: string[]; value: number; onChange: (index: number) => void };

export default function ToggleGroup({ id, className, label, options, value, onChange }: Props) {
  return (
    <div id={id} className={className} role="group" aria-label={label}>
      {options.map((option, index) => (
        <button key={option} type="button" aria-pressed={index === value} onClick={() => onChange(index)}>{option}</button>
      ))}
    </div>
  );
}
