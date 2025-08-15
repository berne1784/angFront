import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { DndDirective } from './dnd.directive';
import { AdminCertificadoComponent } from './admin-certificado.component';
import { ProgressComponent } from '../create-doc/progress-component/progress.component';
import { CardModule } from 'primeng/card';


@NgModule({
  declarations: [AdminCertificadoComponent,DndDirective,ProgressComponent],
  imports: [
    CommonModule,
    CardModule
  ],providers: [] 
})
export class UploadModule { }
