import { CommonModule } from '@angular/common';
import { Component,signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule, RouterOutlet } from '@angular/router';
import { Firestore, collection, collectionData, addDoc,setDoc, doc, deleteDoc, updateDoc } from '@angular/fire/firestore';

@Component({
  selector: 'app-rabies-case',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterOutlet, RouterModule],
  templateUrl: './rabies-case.html',
  styleUrl: './rabies-case.css',
})
export class RabiesCase {
  date = signal('')
  patientName = signal('')
  patientAge = signal<number | null>(null);
  gender = signal('')
  animalType = signal('')
  rabiesStatus = signal('')
  treatmentGiven = signal('')
  rabies: any[] = [];
  editingId = signal<string | null>(null);

  constructor(private firestore: Firestore){
    const patient = collection(this.firestore, 'rabies_cases');
    collectionData(patient, {idField: 'id'})
    .subscribe(data => {
      this.rabies = data;
    });
  }

  
 async addRecord() {
  const record = {
    date: this.date(),
    name: this.patientName(),
    age: this.patientAge(),
    gender: this.gender(),
    type: this.animalType(),
    rabies: this.rabiesStatus(),
    treatment: this.treatmentGiven(),
  };

  const docId = this.editingId() || `${record.name}-${record.date}`;
  const recordDoc = doc(this.firestore, `rabies_cases/${docId}`);

  if (this.editingId()) {
    await updateDoc(recordDoc, record); // update existing
  } else {
    await setDoc(recordDoc, record); // create new
  }

  this.resetRecord();
  this.editingId.set(null);
}

editReport(
  id: string,
  date: string,
  name: string,
  age: number,
  gender: string,
  type: string,
  rabies: string,
  treatment: string
) {
  this.editingId.set(id); // set the actual doc ID
  this.date.set(date);
  this.patientName.set(name);
  this.patientAge.set(age);
  this.gender.set(gender);
  this.animalType.set(type);
  this.rabiesStatus.set(rabies);
  this.treatmentGiven.set(treatment);
}

resetRecord() {
  this.date.set('');
  this.patientName.set('');
  this.patientAge.set(null);
  this.gender.set('');
  this.animalType.set('');
  this.rabiesStatus.set('');
  this.treatmentGiven.set('');
  this.editingId.set(null); // reset editing ID
}

  async deleteRecord(id: string) {
    const reportDoc = doc(this.firestore, `rabies_cases/${id}`);
    await deleteDoc(reportDoc);

    if (this.editingId() === id) {
      this.resetRecord();
    }
  }

  async updateReport(
    id: string,
    newDate: string,
    patientName: string,
    newAge: number,
    newType: string,
    newRabies: string,
    newTreatment: string
  ) {
    const reportDoc = doc(this.firestore, `rabies_cases/${id}`);
    await updateDoc(reportDoc, {
      date: newDate,
      name: patientName,
      age: newAge,
      type: newType,
      rabies: newRabies,
      treatment: newTreatment
    });
    this.resetRecord();
  }
}

