import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ProgressComponent } from '../progress-component/progress.component'
import { DndDirective } from './dnd.directive';
import { UploadComponent } from './upload.component';


@NgModule({
  declarations: [UploadComponent,DndDirective,ProgressComponent],
  imports: [
    CommonModule

  ],providers: []
})
export class UploadModule { }
