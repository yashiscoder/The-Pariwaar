import { useFieldArray, useFormContext } from 'react-hook-form';

const cols: [string, string][] = [
  ['qualification', 'Qualification'], ['degree', 'Degree'], ['specialization', 'Specialization'],
  ['institution', 'School / college / university'], ['year', 'Passing year'],
];
const statuses = ['Studying', 'Completed', 'Discontinued'];

// Any number of qualifications: useFieldArray adds and removes whole rows of inputs.
export function EducationTab() {
  const { register, control } = useFormContext();
  const { fields, append, remove } = useFieldArray({ control, name: 'educations' });
  return (
    <>
      {fields.map((row, i) => (
        <div key={row.id} className="card sub">
          <div className="grid">
            {cols.map(([k, label]) => (
              <label key={k} className="fl">
                <span>{label}</span>
                <input type={k === 'year' ? 'number' : 'text'} {...register(`educations.${i}.${k}`)} />
              </label>
            ))}
            <label className="fl">
              <span>Education status</span>
              <select {...register(`educations.${i}.status`)}>
                <option value="">Select</option>
                {statuses.map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
            <label className="fl wide">
              <span>Additional qualifications</span>
              <textarea rows={2} {...register(`educations.${i}.extra`)} />
            </label>
          </div>
          <button type="button" className="btn ghost" onClick={() => remove(i)}>Remove</button>
        </div>
      ))}
      <button type="button" className="btn ghost" onClick={() => append({})}>Add qualification</button>
    </>
  );
}
