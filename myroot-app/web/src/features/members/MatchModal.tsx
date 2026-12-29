import { useState } from 'react';
import type { Match } from '../../types/member';

interface Props {
  matches: Match[];
  onMap: (personId: number) => void;
  onNew: () => void;
  onClose: () => void;
}

// "Existing Member Found": pick one identity to map, create a new one, or cancel.
// Closing never saves anything, and the form behind it keeps what the user typed.
export function MatchModal({ matches, onMap, onNew, onClose }: Props) {
  const [sel, setSel] = useState<number | null>(null);
  return (
    <div className="ov" role="dialog" aria-modal="true" aria-label="Existing member found">
      <div className="dlg">
        <button type="button" className="x" aria-label="Close" onClick={onClose}>×</button>
        <h2>Existing member found</h2>
        <p className="mu">
          An existing family member matches the entered Name, Date of Birth and Gotra. Please verify the details
          and select the appropriate profile to establish a family relationship.
        </p>
        <div className="tw">
          <table>
            <thead>
              <tr>
                <th>Select</th><th>Photo</th><th>Full name</th><th>Father name</th><th>Mother name</th><th>Date of birth</th>
                <th>Gender</th><th>Gotra</th><th>City</th><th>District</th><th>Complete address</th><th>PIN code</th><th>Existing family</th>
              </tr>
            </thead>
            <tbody>
              {matches.map((m) => (
                <tr key={m.id} className={sel === m.id ? 'sel' : ''}>
                  <td>
                    <input type="checkbox" aria-label={`Select ${m.name}`} checked={sel === m.id} onChange={(e) => setSel(e.target.checked ? m.id : null)} />
                  </td>
                  <td>{m.photo ? <img className="pic sm" src={m.photo} alt="" /> : <div className="pic sm">{m.name[0]}</div>}</td>
                  <td>{m.name}</td><td>{m.fatherName}</td><td>{m.motherName}</td><td>{m.dob ?? ''}</td>
                  <td>{m.gender}</td><td>{m.gotra}</td><td>{m.city}</td><td>{m.district}</td><td>{m.address}</td><td>{m.pin}</td>
                  <td>{m.families.join(', ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="row end">
          <button type="button" className="btn" disabled={sel === null} onClick={() => sel !== null && onMap(sel)}>Add selected member</button>
          <button type="button" className="btn ghost" onClick={onNew}>Create new member</button>
          <button type="button" className="btn ghost" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
