import { useFormContext } from 'react-hook-form';
import { useQuery } from '@tanstack/react-query';
import { gotraApi } from '../../api/gotras';
import type { Member } from '../../types/member';
import { FieldInput } from './FieldsTab';
import { resizeImage } from './photo';
import { bloodGroups, genders, maritalStatuses, relTypes } from './memberFields';

export function BasicTab({ members, editing }: { members: Member[]; editing: boolean }) {
  const { register, watch, setValue } = useFormContext();
  const { data: gotras = [] } = useQuery({ queryKey: ['gotras'], queryFn: gotraApi.list });
  const first = members.length === 0 && !editing;
  const relType = watch('relType');
  const living = watch('isLiving');
  const photo = watch('photo');

  return (
    <div className="grid">
      <div className="fl wide">
        <span>Profile photo (optional)</span>
        <div className="row">
          {photo ? <img className="pic" src={photo} alt="Profile" /> : <div className="pic">?</div>}
          <input type="file" accept="image/*" onChange={async (e) => { const file = e.target.files?.[0]; if (file) setValue('photo', await resizeImage(file)); }} />
          {photo && <button type="button" className="btn ghost" onClick={() => setValue('photo', '')}>Remove</button>}
        </div>
      </div>
      <label className="fl"><span>Full name *</span><input {...register('name')} /></label>
      <label className="fl">
        <span>Gender *</span>
        <select {...register('gender')}>
          <option value="">Select</option>
          {genders.map((g) => <option key={g}>{g}</option>)}
        </select>
      </label>
      <FieldInput f={{ name: 'dob', label: 'Date of birth', type: 'date' }} />
      <FieldInput f={{ name: 'fatherName', label: 'Father name' }} />
      <FieldInput f={{ name: 'motherName', label: 'Mother name' }} />
      <label className="fl">
        <span>Gotra</span>
        <input list="gotras" placeholder="Search or type a new gotra" {...register('gotra')} />
        <datalist id="gotras">{gotras.map((g) => <option key={g} value={g} />)}</datalist>
      </label>

      {first ? (
        <p className="note wide">This is the first member of the tree, so no relationship is needed.</p>
      ) : (
        <>
          <label className="fl">
            <span>Relationship type *</span>
            <select disabled={editing} {...register('relType')}>
              <option value="">Select</option>
              {editing && <option>Self</option>}
              {relTypes.map((r) => <option key={r}>{r}</option>)}
            </select>
          </label>
          <label className="fl">
            <span>Relationship with *</span>
            <select disabled={editing} {...register('relWithPersonId')}>
              <option value="">Select member</option>
              {members.map((m) => <option key={m.person.id} value={m.person.id}>{m.person.name}</option>)}
            </select>
          </label>
          {(relType === 'Husband' || relType === 'Wife') && (
            <FieldInput f={{ name: 'marriage.date', label: 'Marriage date', type: 'date' }} />
          )}
        </>
      )}

      <FieldInput f={{ name: 'mobile', label: 'Mobile number' }} />
      <FieldInput f={{ name: 'email', label: 'Email address' }} />
      <FieldInput f={{ name: 'bloodGroup', label: 'Blood group', type: 'select', options: bloodGroups }} />
      <FieldInput f={{ name: 'maritalStatus', label: 'Marital status', type: 'select', options: maritalStatuses }} />

      <div className="fl">
        <span>Is this person still living?</span>
        <div className="rd">
          <label><input type="radio" value="yes" {...register('isLiving')} /> Yes</label>
          <label><input type="radio" value="no" {...register('isLiving')} /> No</label>
        </div>
      </div>
      {living === 'no' && <FieldInput f={{ name: 'dod', label: 'Date of death', type: 'date' }} />}
    </div>
  );
}
