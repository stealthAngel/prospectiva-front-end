import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { SelectionModel } from '@angular/cdk/collections';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button'; // Added for the button to open modal
import { MatDialog, MatDialogModule } from '@angular/material/dialog'; // Added for MatDialog
import { InvoiceFormComponent } from './invoice-form/invoice-form'; // Import the new component

// Interface for table data
export interface InvoiceItem {
  orden: string;
  posicion: number;
  noDoc: string;
  notaEntrega: string;
  fecha: string;
  material: string;
  un: string;
  descripcion: string;
  ctdAut: number;
  ctdRec: number;
  pu: number;
  importeSinIVA: number;
  moneda: string;
}

// Dummy Data
const ELEMENT_DATA: InvoiceItem[] = [
  { orden: '12345', posicion: 1, noDoc: 'DOC001', notaEntrega: 'NE001', fecha: '2025-10-01', material: 'MAT01', un: 'PZA', descripcion: 'Material de prueba 1', ctdAut: 10, ctdRec: 10, pu: 100, importeSinIVA: 1000, moneda: 'MXN' },
  { orden: '12346', posicion: 2, noDoc: 'DOC002', notaEntrega: 'NE002', fecha: '2025-10-02', material: 'MAT02', un: 'PZA', descripcion: 'Material de prueba 2', ctdAut: 20, ctdRec: 20, pu: 150, importeSinIVA: 3000, moneda: 'MXN' },
  { orden: '12347', posicion: 3, noDoc: 'DOC003', notaEntrega: 'NE003', fecha: '2025-10-03', material: 'MAT03', un: 'PZA', descripcion: 'Material de prueba 3', ctdAut: 5, ctdRec: 5, pu: 200, importeSinIVA: 1000, moneda: 'MXN' },
  { orden: '12348', posicion: 4, noDoc: 'DOC004', notaEntrega: 'NE004', fecha: '2025-10-04', material: 'MAT04', un: 'PZA', descripcion: 'Material de prueba 4', ctdAut: 15, ctdRec: 15, pu: 50, importeSinIVA: 750, moneda: 'MXN' },
  { orden: '12349', posicion: 5, noDoc: 'DOC005', notaEntrega: 'NE005', fecha: '2025-10-05', material: 'MAT05', un: 'PZA', descripcion: 'Material de prueba 5', ctdAut: 8, ctdRec: 8, pu: 300, importeSinIVA: 2400, moneda: 'MXN' }
];

@Component({
  selector: 'app-invoice-upload',
  templateUrl: './invoice-upload.html',
  styleUrls: ['./invoice-upload.scss'],
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatCheckboxModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule, // Added
    MatDialogModule, // Added
  ]
})
export class InvoiceUploadComponent {
  displayedColumns: string[] = ['select', 'orden', 'posicion', 'noDoc', 'notaEntrega', 'fecha', 'material', 'un', 'descripcion', 'ctdAut', 'ctdRec', 'pu', 'importeSinIVA', 'moneda'];
  dataSource = new MatTableDataSource<InvoiceItem>(ELEMENT_DATA);
  selection = new SelectionModel<InvoiceItem>(true, []);

  constructor(public dialog: MatDialog) {} // Inject MatDialog

  openInvoiceFormModal(): void {
    const dialogRef = this.dialog.open(InvoiceFormComponent, {
      width: '600px', // Adjust width as needed
      data: {} // You can pass data to the modal here
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed', result);
      // Handle data returned from the modal if needed
      if (result) {
        // Example: Add new invoice item to the table
        // This would typically involve a backend call and then refreshing the data source
        // For now, let's just log it
        console.log('New invoice data:', result);
      }
    });
  }

  /** Whether the number of selected elements matches the total number of rows. */
  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  /** Selects all rows if they are not all selected; otherwise clear selection. */
  masterToggle() {
    if (this.isAllSelected()) {
      this.selection.clear();
    } else {
      this.dataSource.data.forEach(row => this.selection.select(row));
    }
  }

  /** The label for the checkbox on the passed row */
  checkboxLabel(row?: InvoiceItem): string {
    if (!row) {
      return `${this.isAllSelected() ? 'select' : 'deselect'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.posicion + 1}`;
  }

  getTotalCost() {
    return this.dataSource.data.map(t => t.importeSinIVA).reduce((acc, value) => acc + value, 0);
  }
}