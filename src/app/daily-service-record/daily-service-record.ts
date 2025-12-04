import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { Firestore, collection, collectionData, doc, setDoc, updateDoc, deleteDoc } from '@angular/fire/firestore';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-daily-service-record',
  imports: [CommonModule, FormsModule, RouterOutlet],
  standalone: true,
  templateUrl: './daily-service-record.html',
  styleUrls: ['./daily-service-record.css'],
})
export class DailyServiceRecord {
  title = signal('Patient Record Management');

  date = signal('');
  patientAge = signal<number | null>(null);
  patientName = signal('');
  gender = signal('');
  sicknessDiagnosed = signal('');
  treatmentProvided = signal('');
  attendingPhysician = signal('');

  patients: any[] = [];
  editingId = signal<string | null>(null);

  constructor(private firestore: Firestore) {
    const patientCol = collection(this.firestore, 'daily_service_record');

    collectionData(patientCol, { idField: 'id' }).subscribe((data) => {
      this.patients = data;
    });
  }

  async addRecord() {
    const record = {
      date: this.date(),
      name: this.patientName(),
      age: this.patientAge(),
      gender: this.gender(),
      sickness: this.sicknessDiagnosed(),
      treatment: this.treatmentProvided(),
      physician: this.attendingPhysician(),
      id: this.editingId()
    };

      const docId = `${record.name}-${record.date}`;
    const recordDoc = doc(this.firestore, `daily_service_record/${docId}`);

    if (this.editingId()) {
      await updateDoc(recordDoc, record);
    } else {
      await setDoc(recordDoc, record);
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
    sickness: string,
    treatment: string,
    physician: string
  ) {
    this.editingId.set(id);
    this.date.set(date);
    this.patientName.set(name);
    this.patientAge.set(age);
    this.gender.set(gender);
    this.sicknessDiagnosed.set(sickness);
    this.treatmentProvided.set(treatment);
    this.attendingPhysician.set(physician);
  }

  resetRecord() {
    this.date.set('');
    this.patientName.set('');
    this.patientAge.set(null);
    this.gender.set('');
    this.sicknessDiagnosed.set('');
    this.treatmentProvided.set('');
    this.attendingPhysician.set('');
  }

  async deleteRecord(id: string) {
    const reportDoc = doc(this.firestore, `daily_service_record/${id}`);
    await deleteDoc(reportDoc);

    if (this.editingId() === id) {
      this.resetRecord();
      this.editingId.set(null);
    }
  }
}
