import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SettingsRoutes } from './settings.routing';
import { AdminUserComponent } from '../admin-user/admin-user.component';
import { AdminDocsComponent } from '../admin-docs/admin-docs.component';
import {ToolbarModule} from 'primeng/toolbar';
import { ToastModule } from 'primeng/toast';
import { TableModule } from 'primeng/table';
import { DialogModule } from 'primeng/dialog';
import { BlockUIModule } from 'primeng/blockui';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { AdminTipologyComponent } from '../admin-tipology/admin-tipology.component';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DropdownModule } from 'primeng/dropdown';
import { InputNumberModule } from 'primeng/inputnumber';
import { TooltipModule } from 'primeng/tooltip';
import { PanelModule } from 'primeng/panel';
import { FileUploadModule } from 'primeng/fileupload';
import { CalendarModule } from 'primeng/calendar';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { DividerModule } from 'primeng/divider';
import { TabMenuModule } from 'primeng/tabmenu';
import { TieredMenuModule } from 'primeng/tieredmenu';
import { PanelMenuModule } from 'primeng/panelmenu';
import { FlexLayoutModule, FlexModule } from '@angular/flex-layout';
import { ConfirmationService, MessageService } from 'primeng/api';
import { AdminPermComponent } from '../admin-perm/admin-perm.component';
import { AdminTemaComponent } from '../admin-tema/admin-tema.component';
import { AdminProDocComponent } from '../admin-pro-doc/admin-pro-doc.component';
import { AdminRolComponent } from '../admin-rol/admin-rol.component';
import { AdminCargoComponent } from '../admin-cargo/admin-cargo.component';
import { AdminFlowComponent } from '../admin-flow/admin-flow.component';
import { AdminFlowuserComponent } from '../admin-flowuser/admin-flowuser.component';
import { AdminParamUserComponent } from '../admin-param-user/admin-param-user.component';
import {OrderListModule} from 'primeng/orderlist';
import {PickListModule} from 'primeng/picklist';
import {RadioButtonModule} from 'primeng/radiobutton';
@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(SettingsRoutes),
    ReactiveFormsModule,
    FormsModule,
    ToolbarModule,
    ToastModule,
    TableModule,
    DialogModule,
    BlockUIModule,
    ToastModule,
    TableModule,
    ToolbarModule,
    ButtonModule,
    ConfirmDialogModule,
    DialogModule,
    InputTextModule,
    DropdownModule,
    InputNumberModule,
    TooltipModule,
    PanelModule,
    FileUploadModule,
    CalendarModule,
    MatAutocompleteModule,
    InputTextareaModule,
    DividerModule,
    BlockUIModule,
    TabMenuModule,
    TieredMenuModule,
    PanelMenuModule,
    PickListModule,
    FlexLayoutModule,
    OrderListModule,
    RadioButtonModule
,
  ],
  declarations: [
    AdminUserComponent,
    AdminDocsComponent,
    AdminTipologyComponent,
    AdminPermComponent,
    AdminTemaComponent,
    AdminProDocComponent,
    AdminRolComponent,
    AdminCargoComponent,
    AdminFlowComponent,
    AdminFlowuserComponent,
    AdminParamUserComponent,
  ],
  providers: [
    ConfirmationService,
    MessageService]
})

export class SettingsModule {}
