import type FormFieldProps from '../lib/FormFieldProps';

function Input(params: FormFieldProps) {
  const { id, label, onChange, type, value } = params;

  if (type === 'textarea')
    return (
      <textarea id={id}
        name={id}
        onChange={onChange}
        placeholder={params.placeholder}
      />
    );
  else if (type === 'select')
    return (
      <select id={id} name={id} onChange={onChange}>
        {params.options.map(opt =>
          <option key={opt.label} value={opt.value}>{opt.label}</option>
        )}
      </select>
    );
  return (
    <input
      id={id}
      name={id}
      onChange={onChange}
      placeholder={params.placeholder}
    />
  );
}

export default function FormField(params: FormFieldProps) {
  return (
    <div className='form-field'>
      <label htmlFor={params.id}>{params.label}</label>
      <Input {...params} />
    </div>
  );
}
