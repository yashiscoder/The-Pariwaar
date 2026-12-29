export interface FieldDef {
  name: string;
  label: string;
  type?: 'text' | 'number' | 'date' | 'textarea' | 'select' | 'check' | 'copy';
  options?: string[];
}

export interface TabDef {
  title: string;
  fields: FieldDef[];
  custom?: 'education'; // rendered by its own component instead of the generic field list
}

export const genders = ['Male', 'Female', 'Other'];
export const relTypes = ['Father', 'Mother', 'Husband', 'Wife', 'Son', 'Daughter', 'Brother', 'Sister'];
export const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
export const maritalStatuses = ['Single', 'Married', 'Widowed', 'Divorced'];

const f = (name: string, label: string, type?: FieldDef['type'], options?: string[]): FieldDef => ({ name, label, type, options });

// The tabs after Basic information. Adding a field here adds it to Add and Edit at once.
export const detailTabs: TabDef[] = [
  { title: 'Address', fields: [f('address.country', 'Country'), f('address.state', 'State'), f('address.district', 'District'), f('address.city', 'City / village'), f('address.tehsil', 'Tehsil'), f('address.locality', 'Locality'), f('address.pin', 'PIN code'), f('address.full', 'Complete address', 'textarea'), f('_same', 'Current address is the same as permanent address', 'copy'), f('address.current', 'Current address', 'textarea')] },
  { title: 'Education', fields: [], custom: 'education' },
  { title: 'Professional', fields: [f('professional.status', 'Employment status', 'select', ['Employed', 'Self-employed', 'Student', 'Retired', 'Homemaker', 'Unemployed']), f('professional.occupation', 'Occupation'), f('professional.organization', 'Organization'), f('professional.designation', 'Designation'), f('professional.industry', 'Industry'), f('professional.location', 'Work location'), f('professional.experience', 'Experience (years)', 'number'), f('professional.extra', 'Additional information', 'textarea')] },
  { title: 'Marriage', fields: [f('marriage.spouse', 'Spouse name'), f('marriage.date', 'Marriage date', 'date'), f('marriage.place', 'Marriage location')] },
  { title: 'Privacy', fields: [f('privacy.mobile', 'Show mobile number to connected families', 'check'), f('privacy.email', 'Show email address', 'check'), f('privacy.dob', 'Show date of birth', 'check'), f('privacy.address', 'Show address', 'check'), f('privacy.professional', 'Show professional information', 'check'), f('privacy.education', 'Show educational information', 'check')] },
];
