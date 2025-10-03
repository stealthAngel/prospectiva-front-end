import { Component, OnInit, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { InvoiceItem } from '../invoice-upload'; // Assuming InvoiceItem is exported from invoice-upload.ts

@Component({
  selector: 'app-invoice-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatToolbarModule,
    MatMenuModule,
    MatButtonModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatIconModule,
    MatDialogModule
  ],
  templateUrl: './invoice-form.html',
  styleUrl: './invoice-form.scss'
})
export class InvoiceFormComponent implements OnInit {
  invoiceForm: FormGroup;
  xmlFile: File | null = null;
  pdfFile: File | null = null;
  otherFiles: File[] = [];

  razonesSociales = [
    { value: 'razon1', viewValue: 'Razón Social 1 S.A. de C.V.' },
    { value: 'razon2', viewValue: 'Razón Social 2 S.A. de C.V.' }
  ];

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<InvoiceFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any // You can pass data to the modal if needed
  ) {
    this.invoiceForm = this.fb.group({
      razonSocial: ['', Validators.required],
      facturaXml: [null, Validators.required],
      facturaPdf: [null, Validators.required],
      otrosDocumentos: [null]
    });
  }

  ngOnInit(): void {
    // Backend integration point: Fetch razones sociales
  }

  onFileSelected(event: Event, field: 'xml' | 'pdf' | 'others'): void {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) {
      return;
    }

    if (field === 'xml') {
      this.xmlFile = input.files[0];
      this.invoiceForm.patchValue({ facturaXml: this.xmlFile.name });
    } else if (field === 'pdf') {
      this.pdfFile = input.files[0];
      this.invoiceForm.patchValue({ facturaPdf: this.pdfFile.name });
    } else if (field === 'others') {
      this.otherFiles = Array.from(input.files); // Convert FileList to Array
      this.invoiceForm.patchValue({ otrosDocumentos: this.otherFiles.map(f => f.name).join(', ') });
    }
  }

  selectDocuments(): void {
    // Backend integration point: Logic for "Seleccionar Documentos" button
    console.log('Seleccionar Documentos clicked');
    // This method might need to emit data back to the parent component or close the dialog with data
    this.dialogRef.close({
      formData: this.invoiceForm.value,
      xml: this.xmlFile,
      pdf: this.pdfFile,
      others: this.otherFiles
    });
  }

  // This method will be called when the form is submitted
  onSubmit(): void {
    if (this.invoiceForm.valid) {
      console.log('Uploading files and data:', {
        formData: this.invoiceForm.value,
        xml: this.xmlFile,
        pdf: this.pdfFile,
        others: this.otherFiles
      });
      // Here you would use a service to send a multipart/form-data request
      this.dialogRef.close({
        formData: this.invoiceForm.value,
        xml: this.xmlFile,
        pdf: this.pdfFile,
        others: this.otherFiles
      });
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}