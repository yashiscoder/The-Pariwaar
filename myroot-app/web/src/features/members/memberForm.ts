import type { FormValues, Member, MemberPayload, PersonData } from '../../types/member';

export const emptyForm: FormValues = {
  name: '', gender: '', dob: '', gotra: '', isLiving: 'yes', dod: '', photo: '',
  fatherName: '', motherName: '', mobile: '', email: '', bloodGroup: '', maritalStatus: '',
  relType: '', relWithPersonId: '',
  address: {}, educations: [], professional: {}, marriage: { spouse: '', place: '', date: '' }, privacy: {},
};

// Saved member -> form values (used by Edit). Father and mother names come from real relationships when they exist.
export function fromMember(m: Member): FormValues {
  const p = m.person;
  return {
    ...emptyForm,
    name: p.name, gender: p.gender, dob: p.dob ?? '', gotra: p.gotra, photo: p.photo ?? '',
    isLiving: p.isLiving ? 'yes' : 'no', dod: p.dod ?? '',
    fatherName: m.fatherName || p.fatherName, motherName: m.motherName || p.motherName,
    mobile: p.mobile, email: p.email, bloodGroup: p.bloodGroup, maritalStatus: p.maritalStatus,
    relType: m.relType, relWithPersonId: m.relWithPersonId?.toString() ?? '',
    address: p.address, educations: p.educations ?? [], professional: p.professional,
    marriage: { spouse: p.marriage.spouse, place: p.marriage.place, date: p.marriage.date ?? '' },
    privacy: p.privacy,
  };
}

// Set when the user answers the "Existing member found" popup.
export interface MapExtra {
  mapPersonId?: number;
  forceNew?: boolean;
}

// Form values -> API body. Empty dates become null; a living person has no date of death.
export function toPayload(v: FormValues, extra: MapExtra = {}): MemberPayload {
  const living = v.isLiving === 'yes';
  return {
    name: v.name, gender: v.gender, dob: v.dob || null, gotra: v.gotra, photo: v.photo,
    isLiving: living, dod: living ? null : v.dod || null,
    fatherName: v.fatherName, motherName: v.motherName, mobile: v.mobile, email: v.email,
    bloodGroup: v.bloodGroup, maritalStatus: v.maritalStatus,
    address: v.address, educations: v.educations, professional: v.professional,
    marriage: { ...v.marriage, date: v.marriage.date || null }, privacy: v.privacy,
    relType: v.relType || null, relWithPersonId: v.relWithPersonId ? Number(v.relWithPersonId) : null,
    ...extra,
  };
}

// Share of the key profile fields that are filled in.
export function completion(p: PersonData): number {
  const vals = [p.name, p.gender, p.dob, p.gotra, p.fatherName, p.motherName, p.mobile, p.email, p.address.city, p.educations?.[0]?.qualification, p.professional.occupation];
  return Math.round((100 * vals.filter(Boolean).length) / vals.length);
}
