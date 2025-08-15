import { Component, OnInit, Inject } from '@angular/core';

import { Router } from '@angular/router';

import { DialogService, DialogComponent } from 'ng6-bootstrap-modal';
import Swal from 'sweetalert2';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatDialogModule, MatDialogContent, MatDialogActions } from '@angular/material/dialog';

import { Validators, FormGroup, FormBuilder, FormControl } from '@angular/forms';
import { Subject } from 'rxjs';
import { RiskService } from '../../../_services/risk.service';
import { repeat } from 'lodash';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
import { MatTableDataSource } from '@angular/material/table';
import { SelectionModel } from '@angular/cdk/collections';

export interface promptModel{
  scope:any,
  currentRequest:any
}
export interface DialogData {
  animal: string;
  name: string;
}
@Component({
  selector: 'app-editproducto',
  templateUrl: './editproducto.component.html',
  styleUrls: ['./editproducto.component.scss']
})
export class EditproductoComponent implements OnInit {
  scope:any;
  currentRequest:any;
  form: FormGroup;
  description:string;
  constructor(
    private fb: FormBuilder,
        private dialogRef: MatDialogRef<EditproductoComponent>,
        @Inject(MAT_DIALOG_DATA) data,

    private router: Router,
 
    
  ) { 
    this.description = data.description;
   
  }

  ngOnInit() {
    this.form = this.fb.group({
        description: [this.description, []],
    });
}

save() {
    this.dialogRef.close(this.form.value);
}

close() {
    this.dialogRef.close();
}
}