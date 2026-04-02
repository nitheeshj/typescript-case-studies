// Enums
enum PatientStatus {
  Admitted,
  Discharged,
  UnderObservation
}

enum Role {
  Doctor,
  Nurse,
  Admin
}

// Interfaces
interface Patient {
  id: number;
  name: string;
  email: string;
  gender: string;
  age: number;
  status: PatientStatus;
  vitals: [number, number];
}

interface Staff {
  id: number;
  name: string;
  email: string;
  gender: string;
  age: number;
  role: Role;
}

// Data
let patients: Patient[] = [
  {
    id: 1,
    name: "Alice",
    email: "alice@abc.com",
    gender: "female",
    age: 37,
    status: PatientStatus.UnderObservation,
    vitals: [120, 80]
  },
  {
    id: 2,
    name: "Bob",
    email: "bob@abc.com",
    gender: "male",
    age: 40,
    status: PatientStatus.Discharged,
    vitals: [110, 70]
  }
];

let staffMembers: Staff[] = [
  {
    id: 1,
    name: "Dr. Nitheesh Chandra",
    email: "drnitheesh@hospital.com",
    gender: "male",
    age: 26,
    role: Role.Doctor
  },
  {
    id: 2,
    name: "Mary",
    email: "mary@hospital.com",
    gender: "female",
    age: 32,
    role: Role.Nurse
  }
];

// Classes
class Nurse {
  constructor(public name: string) {}

  takeVitals(patient: Patient, vitals: [number, number]): void {
    patient.vitals = vitals;
    console.log(`${this.name} updated vitals for ${patient.name}`);
  }
}

class Doctor {
  constructor(public name: string, public specialty: string) {}

  prescribe(patient: Patient, medication: string): void {
    console.log(`${this.name} prescribed ${medication} to ${patient.name}`);
  }
}

// Functions
function printStaffSummary(staffList: Staff[]): void {
  for (let staff of staffList) {
    console.log(`${staff.name} - ${Role[staff.role]}`);
  }
}

function printPatientSummary(patientList: Patient[]): void {
  for (let patient of patientList) {
    console.log(`${patient.name} - ${PatientStatus[patient.status]}`);
  }
}

function findPatientById(
  patients: Patient[],
  id: number
): Patient | undefined {
  return patients.find(p => p.id === id);
}

// Usage
const nurse = new Nurse("Carol");
const doctor = new Doctor("Dr. Jordan B Peterson", "Psychiatrist");

const patient = patients[0]; // could be undefined

if (patient) {
  nurse.takeVitals(patient, [118, 76]);
  doctor.prescribe(patient, "Prodep 60mg");
}

// function calls
printStaffSummary(staffMembers);
printPatientSummary(patients);

const found = findPatientById(patients, 1);
console.log(found);