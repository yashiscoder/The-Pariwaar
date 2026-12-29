import { useEffect, useRef, useState } from 'react';
import { isAxiosError } from 'axios';
import { FormProvider, useForm } from 'react-hook-form';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate, useParams } from 'react-router-dom';
import { membersApi } from '../../api/members';
import { errorText } from '../../api/client';
import type { FormValues, Match } from '../../types/member';
import { BasicTab } from './BasicTab';
import { EducationTab } from './EducationTab';
import { FieldsTab } from './FieldsTab';
import { MatchModal } from './MatchModal';
import { ReviewTab } from './ReviewTab';
import { detailTabs } from './memberFields';
import { emptyForm, fromMember, toPayload, type MapExtra } from './memberForm';

const titles = ['Basic information', ...detailTabs.map((t) => t.title), 'Review & save'];

// One page for both Add and Edit. The only difference is whether an id is in the URL.
export function MemberFormPage() {
  const { id } = useParams();
  const editing = !!id;
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [tab, setTab] = useState(0);
  const [error, setError] = useState('');
  const [matches, setMatches] = useState<Match[] | null>(null);
  const loaded = useRef(false);
  const form = useForm<FormValues>({ defaultValues: emptyForm });
  const { data: members = [], isLoading } = useQuery({ queryKey: ['members'], queryFn: membersApi.list });

  // Edit: fill the form once from the saved member.
  useEffect(() => {
    if (!editing || loaded.current) return;
    const m = members.find((x) => x.person.id === Number(id));
    if (m) {
      form.reset(fromMember(m));
      loaded.current = true;
    }
  }, [editing, id, members, form]);

  const save = useMutation({
    mutationFn: ({ v, extra }: { v: FormValues; extra?: MapExtra }) =>
      editing ? membersApi.update(Number(id), toPayload(v)) : membersApi.create(toPayload(v, extra)),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['members'] });
      qc.invalidateQueries({ queryKey: ['gotras'] });
      navigate('/directory');
    },
    onError: (e) => {
      // 409 = the entered Name + DOB + Gotra matches existing profiles: ask the user what to do.
      if (isAxiosError(e) && e.response?.status === 409 && e.response.data?.matches) setMatches(e.response.data.matches);
      else setError(errorText(e));
    },
  });

  const choose = (extra: MapExtra) => {
    setMatches(null);
    save.mutate({ v: form.getValues(), extra });
  };

  if (isLoading) return <p className="center">Loading…</p>;
  const last = titles.length - 1;
  const current = tab > 0 && tab < last ? detailTabs[tab - 1] : null;

  return (
    <FormProvider {...form}>
      <form className="card" onSubmit={form.handleSubmit((v) => { setError(''); save.mutate({ v }); })}>
        <div className="tabs">
          {titles.map((t, i) => (
            <button type="button" key={t} className={i === tab ? 'tab on' : 'tab'} onClick={() => setTab(i)}>{t}</button>
          ))}
        </div>
        {error && <div className="err">{error}</div>}
        {tab === 0 && <BasicTab members={members} editing={editing} />}
        {current && (current.custom === 'education' ? <EducationTab /> : <FieldsTab fields={current.fields} />)}
        {tab === last && <ReviewTab />}
        <div className="row end">
          <button type="button" className="btn ghost" onClick={() => navigate('/directory')}>Cancel</button>
          <button type="button" className="btn ghost" disabled={tab === 0} onClick={() => setTab(tab - 1)}>Back</button>
          <button type="button" className="btn ghost" disabled={tab === last} onClick={() => setTab(tab + 1)}>Next</button>
          <button className="btn" disabled={save.isPending}>{editing ? 'Save changes' : 'Save member'}</button>
        </div>
      </form>
      {matches && (
        <MatchModal
          matches={matches}
          onMap={(personId) => choose({ mapPersonId: personId })}
          onNew={() => choose({ forceNew: true })}
          onClose={() => setMatches(null)}
        />
      )}
    </FormProvider>
  );
}
