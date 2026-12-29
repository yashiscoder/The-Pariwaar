export interface PersonData {
  id: number;
  name: string;
  gender: string;
  dob: string | null;
  gotra: string;
  isLiving: boolean;
  dod: string | null;
  fatherName: string;
  motherName: string;
  mobile: string;
  email: string;
  bloodGroup: string;
  maritalStatus: string;
  photo: string;
  address: Record<string, string>;
  educations: Record<string, string>[];
  professional: Record<string, string>;
  marriage: { spouse: string; place: string; date: string | null };
  privacy: Record<string, boolean>;
}

export interface Member {
  relType: string;
  relWithPersonId: number | null;
  person: PersonData;
  fatherName: string;
  motherName: string;
}

// What we send to the API.
export type MemberPayload = Omit<PersonData, "id"> & {
  relType: string | null;
  relWithPersonId: number | null;
  mapPersonId?: number;
  forceNew?: boolean;
};

// What the form holds: dates and ids are plain strings while the user types.
export interface FormValues {
  name: string;
  gender: string;
  dob: string;
  gotra: string;
  isLiving: "yes" | "no";
  dod: string;
  fatherName: string;
  motherName: string;
  mobile: string;
  email: string;
  bloodGroup: string;
  maritalStatus: string;
  photo: string;
  relType: string;
  relWithPersonId: string;
  address: Record<string, string>;
  educations: Record<string, string>[];
  professional: Record<string, string>;
  marriage: { spouse: string; place: string; date: string };
  privacy: Record<string, boolean>;
}

// One row of the "Existing member found" popup.
export interface Match {
  id: number;
  name: string;
  photo: string;
  fatherName: string;
  motherName: string;
  dob: string | null;
  gender: string;
  gotra: string;
  city: string;
  district: string;
  address: string;
  pin: string;
  families: string[];
}
