export interface RadioGroupOption {
  label: string;
  value: string | number;
  type?: string;
  checked?: boolean;
  disabled?: boolean;
}
export type RadioGroupDirection = 'vertical' | 'horizontal';
