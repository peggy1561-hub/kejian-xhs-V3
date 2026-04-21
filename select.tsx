import React from 'react';

type SelectContextValue = {
  value?: string;
  onValueChange?: (value: string) => void;
};

const SelectContext = React.createContext<SelectContextValue>({});

export function Select({ value, onValueChange, children }: { value?: string; onValueChange?: (value: string) => void; children: React.ReactNode; }) {
  return <SelectContext.Provider value={{ value, onValueChange }}>{children}</SelectContext.Provider>;
}

export function SelectTrigger({ className = '', children }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={`h-11 w-full ${className}`.trim()}>{children}</div>;
}

export function SelectValue() {
  const { value } = React.useContext(SelectContext);
  return <span>{value}</span>;
}

export function SelectContent({ children, className = '' }: React.HTMLAttributes<HTMLSelectElement>) {
  const { value, onValueChange } = React.useContext(SelectContext);
  const options = React.Children.toArray(children).filter(Boolean) as React.ReactElement[];

  return (
    <select
      value={value}
      onChange={(e) => onValueChange?.(e.target.value)}
      className={`h-11 w-full rounded-2xl border border-slate-200 bg-white px-4 text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200 ${className}`.trim()}
    >
      {options.map((child) => {
        const { value: optionValue, children: optionChildren } = child.props;
        return (
          <option key={optionValue} value={optionValue}>
            {optionChildren}
          </option>
        );
      })}
    </select>
  );
}

export function SelectItem({ value, children }: { value: string; children: React.ReactNode }) {
  return <option value={value}>{children}</option>;
}
