import { useFormContext } from 'react-hook-form';
import type { FieldDef } from './memberFields';

// One input, chosen by the field definition. register() connects it to the form.
export function FieldInput({ f }: { f: FieldDef }) {
  const { register, setValue, getValues } = useFormContext();
  if (f.type === 'copy')
    return (
      <label className="ck wide">
        <input type="checkbox" onChange={(e) => e.target.checked && setValue('address.current', getValues('address.full'))} /> {f.label}
      </label>
    );
  if (f.type === 'check')
    return (
      <label className="ck">
        <input type="checkbox" {...register(f.name)} /> {f.label}
      </label>
    );
  return (
    <label className="fl">
      <span>{f.label}</span>
      {f.type === 'textarea' ? (
        <textarea rows={3} {...register(f.name)} />
      ) : f.type === 'select' ? (
        <select {...register(f.name)}>
          <option value="">Select</option>
          {f.options?.map((o) => <option key={o}>{o}</option>)}
        </select>
      ) : (
        <input type={f.type ?? 'text'} {...register(f.name)} />
      )}
    </label>
  );
}

// Renders any tab from a list of field definitions.
export function FieldsTab({ fields }: { fields: FieldDef[] }) {
  return <div className="grid">{fields.map((f) => <FieldInput key={f.name} f={f} />)}</div>;
}
