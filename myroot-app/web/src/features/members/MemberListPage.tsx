import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { membersApi } from '../../api/members';
import { errorText } from '../../api/client';
import { completion } from './memberForm';

export function MemberListPage() {
  const { data = [], isLoading, error } = useQuery({ queryKey: ['members'], queryFn: membersApi.list });
  const [q, setQ] = useState('');
  if (isLoading) return <p className="center">Loading…</p>;
  if (error) return <div className="err">{errorText(error)}</div>;

  const names = new Map(data.map((m) => [m.person.id, m.person.name]));
  const rows = data.filter((m) => `${m.person.name} ${m.person.fatherName} ${m.person.gotra}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <div className="tb">
        <input type="search" aria-label="Search members" placeholder="Search name, father or gotra" value={q} onChange={(e) => setQ(e.target.value)} />
        <Link className="btn" to="/members/new">Add member</Link>
      </div>
      <div className="card tw">
        <table>
          <thead>
            <tr><th>Name</th><th>Father</th><th>Gender</th><th>Date of birth</th><th>Gotra</th><th>Relationship</th><th>Status</th><th>Profile</th><th></th></tr>
          </thead>
          <tbody>
            {rows.map(({ person: p, relType, relWithPersonId, fatherName }) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{fatherName}</td>
                <td>{p.gender}</td>
                <td>{p.dob ?? ''}</td>
                <td>{p.gotra}</td>
                <td>{relType === 'Self' ? 'Self' : `${relType} of ${names.get(relWithPersonId ?? 0) ?? ''}`}</td>
                <td>{p.isLiving ? 'Living' : 'Deceased'}</td>
                <td>{completion(p)}%</td>
                <td><Link className="btn ghost" to={`/members/${p.id}/edit`}>Edit</Link></td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={9}>No members yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
