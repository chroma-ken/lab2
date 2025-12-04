import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, doc, setDoc, updateDoc, deleteDoc } from '@angular/fire/firestore';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-water-analysis',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterOutlet],
  templateUrl: './water-analysis.html',
  styleUrl: './water-analysis.css',
})
export class WaterAnalysis {
  date = signal('');
  sourceAddress = signal('');
  waterStatus = signal('');
  remarks = signal('');
  water: any[] = [];
  editingId = signal<string | null>(null);

  constructor(private firestore: Firestore) {
    const waterCol = collection(this.firestore, 'water_analysis');
    collectionData(waterCol, { idField: 'id' }).subscribe((data) => {
      this.water = data;
    });
  }

  async addRecord() {
    const record = {
      date: this.date(),
      sourceAddress: this.sourceAddress(),
      waterStatus: this.waterStatus(),
      remarks: this.remarks(),
      id: this.editingId(),
    };

    if (!record.date || !record.sourceAddress) return;

    // Use date + address as document ID
    const docId = `${record.sourceAddress}-${record.date}`;
    const recordDoc = doc(this.firestore, `water_analysis/${docId}`);

    if (this.editingId()) {
      // Update existing
      await updateDoc(recordDoc, record);
    } else {
      // Add new
      await setDoc(recordDoc, record);
    }

    this.resetRecord();
    this.editingId.set(null);
  }

  editReport(id: string, date: string, address: string, status: string, remark: string) {
    this.editingId.set(id);
    this.date.set(date);
    this.sourceAddress.set(address);
    this.waterStatus.set(status);
    this.remarks.set(remark);
  }

  resetRecord() {
    this.date.set('');
    this.sourceAddress.set('');
    this.waterStatus.set('');
    this.remarks.set('');
    this.editingId.set(null);
  }

  async deleteRecord(id: string) {
    const reportDoc = doc(this.firestore, `water_analysis/${id}`);
    await deleteDoc(reportDoc);

    if (this.editingId() === id) {
      this.resetRecord();
    }
  }

  async updateReport(id: string, newDate: string, newAddress: string, newStatus: string, newRemark: string) {
    const recordDoc = doc(this.firestore, `water_analysis/${id}`);
    await updateDoc(recordDoc, {
      date: newDate,
      sourceAddress: newAddress,
      waterStatus: newStatus,
      remarks: newRemark,
    });
    this.resetRecord();
  }
}
