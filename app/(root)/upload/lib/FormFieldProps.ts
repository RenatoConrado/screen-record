import type { ChangeEvent } from 'react';

export type onChangeParam = ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>;

interface Common {
  id: string;
  label: string;
  value: string;
  onChange: (e: onChangeParam) => void;
}

interface inputProps extends Common {
  type: 'input' | 'textarea';
  placeholder: string;
}

interface SelectProps extends Common {
  type: 'select';
  options: Array<{ value: string, label: string; }>;
}

type FormFieldProps = inputProps | SelectProps;

export default FormFieldProps;
