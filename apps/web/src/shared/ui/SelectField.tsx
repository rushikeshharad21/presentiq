import type { ChangeEvent } from "react";
import { FIELD_CLASS } from "./styles";

export interface Option<T extends string> {
  value: T;
  label: string;
}

interface SelectFieldProps<T extends string> {
  id: string;
  label: string;
  value: T;
  options: readonly Option<T>[];
  onChange: (value: T) => void;
}

export function SelectField<T extends string>({
  id,
  label,
  value,
  options,
  onChange,
}: SelectFieldProps<T>) {
  function handleChange(event: ChangeEvent<HTMLSelectElement>) {
    const match = options.find((option) => option.value === event.target.value);
    if (match) {
      onChange(match.value);
    }
  }

  return (
    <div className="grid gap-1">
      <label htmlFor={id} className="text-sm text-muted">
        {label}
      </label>
      <select id={id} value={value} onChange={handleChange} className={FIELD_CLASS}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
