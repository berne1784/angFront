import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { UploadComponent } from './upload/upload.component';
import { CreateRegComponent } from './create-reg/create-reg.component';
import { ListFilesComponent } from './list-files/list-files.component';
import { SelTypeComponent } from './sel-type/sel-type.component';
import { CreateDocComponent } from './create-doc.component';
//import { ProgressComponent } from './progress-component/progress.component'

import {ChipsModule} from 'primeng/chips';
import { PdfViewerModule } from 'ng2-pdf-viewer';
import { InlineSVGModule } from 'ng-inline-svg';
import {BadgeModule} from 'primeng/badge';
import {TabViewModule} from 'primeng/tabview';
import { ConfirmationService, MessageService } from 'primeng/api';
import {ToastModule} from 'primeng/toast';
import {TableModule} from 'primeng/table';
import {ToolbarModule} from 'primeng/toolbar';
import {ButtonModule} from 'primeng/button';
import {ConfirmDialogModule} from 'primeng/confirmdialog';
import {DialogModule} from 'primeng/dialog';
import {InputTextModule} from 'primeng/inputtext';
import {DropdownModule} from 'primeng/dropdown';
import {InputNumberModule} from 'primeng/inputnumber';
import {TooltipModule} from 'primeng/tooltip';
import {PanelModule} from 'primeng/panel';
import {FileUploadModule} from 'primeng/fileupload';
import {CalendarModule} from 'primeng/calendar';
import {InputTextareaModule} from 'primeng/inputtextarea';
import {DividerModule} from 'primeng/divider';
import {BlockUIModule} from 'primeng/blockui';
import { FuseSharedModule } from 'src/@fuse/shared.module';
import { FuseConfirmDialogModule, FuseMaterialColorPickerModule } from 'src/@fuse/components';
import { MatIconModule } from '@angular/material/icon';
import {StepsModule} from 'primeng/steps';
import {OrderListModule} from 'primeng/orderlist';
import {CardModule} from 'primeng/card';
import { CreateDocVerComponent } from './create-doc/create-doc.component';
import { FormsModule } from '@angular/forms';
import { AutoCompleteModule } from 'primeng/autocomplete';
import {InputSwitchModule} from 'primeng/inputswitch';
import {OverlayPanelModule} from 'primeng/overlaypanel';

const routes: Routes = [
  {
    path: '',
    component: CreateDocComponent,
    children:[
      {
        path:'', 
        redirectTo: 'upload-component', 
        pathMatch: 'full'
      },
      {
        path: 'upload-component',
        component: UploadComponent
      },
      {
        path: 'upload-component/:tipo/:documento/:estado',
        component: UploadComponent
      },
      {
        path: 'list-files-component',
        component: ListFilesComponent
      },
      {
        path: 'list-files-component/:tipo/:documento/:estado',
        component: ListFilesComponent
      },
      {
        path: 'sel-type-component',
        component: SelTypeComponent
      },
      {
        path: 'record-component',
        component: CreateRegComponent
      },
      {
        path: 'record-component/:tipo/:documento/:estado',
        component: CreateRegComponent
      },
      {
        path: 'document-component',
        component: CreateDocVerComponent
      },
      {
        path: 'document-component/:tipo/:documento/:estado',
        component: CreateDocVerComponent
      },
      {
        path: 'reg-component',
        component: CreateRegComponent
      },
      {
        path: 'reg-component/:tipo/:documento/:estado',
        component: CreateRegComponent
      }
      
    ]
  }
];

@NgModule({
  declarations: [CreateDocComponent,CreateDocVerComponent,UploadComponent, CreateRegComponent, ListFilesComponent, SelTypeComponent],
  imports: [
    RouterModule.forChild(routes),
    InputSwitchModule,
    CardModule,
    OrderListModule,
    MatIconModule,
    StepsModule,
    FuseSharedModule,
    FuseConfirmDialogModule, 
    FuseMaterialColorPickerModule,
    CommonModule,
    BlockUIModule,
    ToastModule,
    TableModule,
    ButtonModule,
    ToolbarModule,
    ConfirmDialogModule,
    DialogModule,
    ChipsModule,
    PdfViewerModule,
    InlineSVGModule,
    BadgeModule,
    TabViewModule,
    DividerModule,
    InputTextareaModule,
    CalendarModule,
    FileUploadModule,
    PanelModule,
    TooltipModule,
    InputNumberModule,
    DropdownModule,
    InputTextModule,
    FormsModule,
    AutoCompleteModule,
    OverlayPanelModule
  ],
  exports:[
    RouterModule
  ],
  providers: [ ConfirmationService,MessageService]
})
export class CreateDocModule {}
