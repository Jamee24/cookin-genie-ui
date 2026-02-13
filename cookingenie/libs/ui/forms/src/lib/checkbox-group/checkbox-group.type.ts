export type CheckboxGroupDirection = "vertical" | "horizontal";
export type CheckboxPosition = 'start' | 'end';
export interface CheckboxGroupOption {
  label: string;
  value: string | number;
  type?: string;
  checked?: boolean;
  disabled?: boolean;
}
export type OptionAllState = 'checked' | 'indeterminate' | '';

