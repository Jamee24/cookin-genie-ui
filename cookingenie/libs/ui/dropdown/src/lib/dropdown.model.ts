export interface DropdownOption<T = unknown> {
    id?: string;
    label?: string;
    value: string | number | boolean;
    data?: T
  }

export interface Dropdown<T = unknown> {
    toggleDropdown: () => void;
    selectOption: (option: DropdownOption<T>, event?: Event) => void;
}