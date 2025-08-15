import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatChipsModule } from '@angular/material/chips';
import { MatRippleModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
//import { MatDatetimepickerModule, MatNativeDatetimeModule } from "@mat-datetimepicker/core";
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { NgxDnDModule } from '@swimlane/ngx-dnd';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { FuseSharedModule } from 'src/@fuse/shared.module';
import { FuseConfirmDialogModule, FuseMaterialColorPickerModule } from 'src/@fuse/components';
import { BoardResolve, ScrumboardService } from 'src/app/main/apps/scrumboard/scrumboard.service';
import { ScrumboardComponent } from 'src/app/main/apps/scrumboard/scrumboard.component';
import { ScrumboardBoardComponent } from 'src/app/main/apps/scrumboard/board/board.component';
import { ScrumboardBoardListComponent } from 'src/app/main/apps/scrumboard/board/list/list.component';
import { ScrumboardBoardCardComponent } from 'src/app/main/apps/scrumboard/board/list/card/card.component';
import { ScrumboardBoardEditListNameComponent } from 'src/app/main/apps/scrumboard/board/list/edit-list-name/edit-list-name.component';
import { ScrumboardBoardAddCardComponent } from 'src/app/main/apps/scrumboard/board/list/add-card/add-card.component';
import { ScrumboardBoardAddListComponent } from 'src/app/main/apps/scrumboard/board/add-list/add-list.component';
import { ScrumboardCardDialogComponent } from 'src/app/main/apps/scrumboard/board/dialogs/card/card.component';
import { ScrumboardLabelSelectorComponent } from 'src/app/main/apps/scrumboard/board/dialogs/card/label-selector/label-selector.component';
import { ScrumboardEditBoardNameComponent } from 'src/app/main/apps/scrumboard/board/edit-board-name/edit-board-name.component';
import { ScrumboardBoardSettingsSidenavComponent } from 'src/app/main/apps/scrumboard/board/sidenavs/settings/settings.component';
import { ScrumboardBoardColorSelectorComponent } from 'src/app/main/apps/scrumboard/board/sidenavs/settings/board-color-selector/board-color-selector.component';
import { AddRisksComponent } from './Risks/add-risks/add-risks.component';
import { AnaRisksComponent } from './Risks/ana-risks/ana-risks.component';
import { TraRisksComponent } from './Risks/tra-risks/tra-risks.component';
import { ListRiskIngComponent } from './Risks/list-risk-ing/listRiskIng.component';
import { SegRisksComponent } from './Risks/seg-risks/seg-risks.component';
import { MatStepperModule } from '@angular/material/stepper';
import { MatSelectModule } from '@angular/material/select';
import { RiskService } from '../_services/risk.service';
import { MatRadioButton, MatRadioModule } from '@angular/material/radio';
import { MatTableModule } from '@angular/material/table';
import { EditRiskComponent } from './Risks/edit-risk/edit-risk.component';
import { ListRiskAnaComponent } from './Risks/list-risk-ana/listRiskAna.component';
import { GestionRiskComponent } from './Risks/gestion-risk/gestion-risk.component';
//GestionOpoComponent
import { GestionOpoComponent } from './Risks/gestion-opo/gestion-opo.component';
import { ListRiskTraComponent } from './Risks/list-risk-tra/listRiskTra.component';
import { MatPaginatorModule } from '@angular/material/paginator';
import { DiaRisksComponent } from './Risks/dia-risk/dia-risks.component';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { ComRisksComponent } from './Risks/com-risk/com-risks.component';
import { AddComplaintComponent } from './Complaints/add-complaint/add-complaint.component';
import { AddresponsableComponent } from './Complaints/add-responsable/add-responsable.component';
import { ListcomplaintsComponent } from './Complaints/List-Complains/listcomplaints.component';
import { Listcomplaints2Component } from './Complaints/List-Complains-2/listcomplaints2.component';
import { AnaComplainComponent } from './Complaints/Acciones/ana-complain.component';
import { CommonModule, DatePipe } from '@angular/common';
import { Listcomplaints3Component } from './Complaints/List-Complains-3/listcomplaints3.component';
import { EditComplainComponent } from './Complaints/Edit-Acciones/edit-complain.component';
import { Listcomplaints4Component } from './Complaints/List-Complains-4/listcomplaints4.component';
import { AprComplaintComponent } from './Complaints/apr-complaint/apr-complaint.component';

import { DiaComplainComponent } from './Complaints/dia-complain/dia-complain.component';

import { Listcomplaints5Component } from './Complaints/List-Complains-5/listcomplaints5.component';
import { MatExpansionModule } from '@angular/material/expansion';
import { ReporteComponent } from './Risks/reportes/reporte.component';
import { MatBadgeModule } from '@angular/material/badge';
import { CreateActivityComponent } from './databalance/create-activity/create-activity.component';
import { DataBalanceService } from './databalance/Services/dataBalance.service';


import { CurrencyMaskModule } from "ng2-currency-mask";
import { ListActivityPenComponent } from './databalance/list-activity-pen/list-activity-pen.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatTabsModule } from '@angular/material/tabs';
import { NgApexchartsModule } from 'ng-apexcharts';
import { FillActComponent } from './databalance/fill-act/fill-act.component';
import { ChartsModule } from 'ng2-charts';
import { MaterialFileUploadComponent } from './databalance/material-file-upload/material-file-upload.component';
import { DiaAnaComponent } from './Risks/dia-ana/dia-ana.component';
import { ListDeterminaCausasComponent } from './databalance/list-determina-causas/list-determina-causas.component';
import { AprActComponent } from './databalance/apr-act/apr-act.component';
import { ListPorAprobar } from './databalance/list-por-aprobar/list-por-aprobar.component';
import { ListActivityComponent } from './databalance/list-activity/list-activity.component';
import { AddCausasComponent } from './databalance/causas/add-causas.component';
import { ListAprCausasComponent } from './databalance/list-apr-causas/list-apr-causas.component';
import { DiaAprCausasComponent } from './databalance/dia-apr-causas/dia-apr-causas.component';
import { ListAprobadasCaComponent } from './databalance/list-aprobadas-ca/list-aprobadas-ca.component';
import { TablesComponent } from './databalance/tables/tables.component';

import { DiaAprReqComponent } from './databalance/dia-apr-req/dia-apr-req.component';
import { ListAceptadasReqComponent } from './databalance/list-aceptadas-req/list-aceptadas-req.component';
import { DiaAprRepAceComponent } from './databalance/dia-apr-rep-ace/dia-apr-rep-ace.component';
import { DiaAgrEntComponent } from './databalance/dia-agr-ent/dia-agr-ent.component';
import { ListAprReqEarComponent } from './databalance/list-apr-req-ear/list-apr-req-ear.component';
import { DiaAprReqEarComponent } from './databalance/dia-apr-req-ear/dia-apr-req-ear.component';
import { DiaCerReqEarComponent } from './databalance/dia-cer-req-ear/dia-cer-req-ear.component';
import { DiaAprRecReqComponent } from './databalance/dia-apr-rec-req/dia-apr-rec-req.component';
import { EditproductoComponent } from './Risks/editproducto/editproducto.component';
import { QueryActComponent } from './databalance/query-act/query-act.component';
import { RptConMenComponent } from './databalance/rpt-con-men/rpt-con-men.component';
import { ReportesDbComponent } from './databalance/reportes-db/reportes-db.component';
import { RptPorActComponent } from './databalance/rpt-por-act/rpt-por-act.component';
import { RptDePreComponent } from './databalance/rpt-de-pre/rpt-de-pre.component';
import { CfgCierreMesComponent } from './databalance/cfg-cierre-mes/cfg-cierre-mes.component';
import { QryRiskListComponent } from './Risks/qry-risk-list/qry-risk-list.component';

import { RiskListInvComponent } from './Risks/risk-list-inv/risk-list-inv.component';
import { RiskInvIngComponent } from './Risks/risk-inv-ing/risk-inv-ing.component';

import { ChargeDocComponent } from './Risks/chargedoc/chargedoc.component';
import { DiaRisks2Component } from './Risks/dia-risk 2/dia-risks2.component';
import { CreateRequestComponent } from './Request/create-request/create-request.component';
import { ListDetCauAccComponent } from './Request/list-det-cau-acc/list-det-cau-acc.component';
import { AddCauAccReqComponent } from './Request/add-cau-acc-req/add-cau-acc-req.component';
import { ListAprCyaReqComponent } from './Request/list-apr-cya-req/list-apr-cya-req.component';
import { DiaAprCyaReqComponent } from './Request/dia-apr-cya-req/dia-apr-cya-req.component';
import { ListDetRioReqComponent } from './Request/list-det-rio-req/list-det-rio-req.component';
import { EditRequestComponent } from './Request/edit-request/edit-request.component';
import { ListAprCluReqComponent } from './Request/list-apr-clu-req/list-apr-clu-req.component';
import { ListRepCluReqComponent } from './Request/list-rep-clu-req/list-rep-clu-req.component';
import { DiaAprCluReqComponent } from './Request/dia-apr-clu-req/dia-apr-clu-req.component';
import { AddAccReqComponent } from './Request/add-acc-req/add-acc-req.component';
import { GraphicsComponent } from './databalance/graphics/graphics.component';
import { GraphicsdetailmesComponent } from './databalance/graphicsdetailmes/graphicsdetailmes.component';
import { RptCauAccComponent } from './databalance/rpt-cau-acc/rpt-cau-acc.component';
import { RptCumProComponent } from './databalance/rpt-cum-pro/rpt-cum-pro.component';
import { TabMenuModule } from 'primeng/tabmenu';
import { Search2DocComponent } from './GestionDocumental/front/search2-doc/search2-doc.component';

//CONTRATOS
import { ListContractsComponent } from './Juridico/Contracts/list-contracts/list-contracts.component';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { TableModule } from 'primeng/table';
import { ToolbarModule } from 'primeng/toolbar';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { DropdownModule } from 'primeng/dropdown';
import { ListboxModule } from 'primeng/listbox';
import { InputNumberModule } from 'primeng/inputnumber';
import { TooltipModule } from 'primeng/tooltip';
import { PanelModule } from 'primeng/panel';
import { FileUploadModule } from 'primeng/fileupload';
import { FullCalendarModule } from '@fullcalendar/angular';
import dayGridPlugin from '@fullcalendar/daygrid';
import { CalendarModule } from 'primeng/calendar';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { DividerModule } from 'primeng/divider';
import { GlpiService } from './databalance/Services/glpi.service';
import { GlpiReporteComponentComponent } from './glpi/glpi-reporte-component/glpi-reporte-component.component';
import { RptCauAccReqComponent } from './databalance/rpt-cau-acc-req/rpt-cau-acc-req.component';
import { GraphicsContractsComponent } from './Juridico/Contracts/graphics/graphics.component';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { BlockUIModule } from 'primeng/blockui';
import { ListFiniquitosComponent } from './Juridico/Finiquito/list-finiquitos/list-finiquitos.component';
import { ListAdendumsComponent } from './Juridico/Adendums/list-adendums/list-adendums.component';
import { ListConveniosComponent } from './Juridico/Convenios/list-convenios/list-convenios.component';
//import { CreateDocComponent } from './GestionDocumental/front/create-doc/create-doc/create-doc.component';
import { SearchDocComponent } from './GestionDocumental/front/search-doc/search-doc.component';

import { TieredMenuModule } from 'primeng/tieredmenu';
import { PanelMenuModule } from 'primeng/panelmenu';

import { BrowserModule } from '@angular/platform-browser';
import { SettingsComponent } from './GestionDocumental/front/settings/settings.component';
import { SettingsModule } from './GestionDocumental/front/settings/settings.module';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { NgxCSVtoJSONModule } from 'ngx-csvto-json';
//SISTEMA DOCUMENTAL
import { ChipsModule } from 'primeng/chips';
import { ReportsReqComponent } from './Request/reports-req/reports-req.component';
import { BackrequestComponent } from './Request/backrequest/backrequest.component';
import { PdfViewerModule } from 'ng2-pdf-viewer';
import { InlineSVGModule } from 'ng-inline-svg';
import { BadgeModule } from 'primeng/badge';
import { TabViewModule } from 'primeng/tabview';
import { AprobVerComponent } from './GestionDocumental/front/aprob-ver/aprob-ver.component';
import { ModifyDocComponent } from './GestionDocumental/front/modify-doc/modify-doc.component';
import { VisorComponent } from './GestionDocumental/front/search-doc/componentes/visor/visor.component';
import { VisorDocComponent } from './GestionDocumental/front/search-doc/componentes2/visor-doc/visor-doc.component';
import { RptActExcGasComponent } from './databalance/rpt-act-exc-gas/rpt-act-exc-gas.component';
import { ReportsComponent } from './GestionDocumental/front/reports/reports.component';
import { DiaCrearAnioComponent } from './databalance/dia-crear-anio/dia-crear-anio.component';
import { CargarFirmaElecComponent } from './FirmaElectronica/pages/cargar-firma-elec/cargar-firma-elec.component';
import { DndDirective } from './FirmaElectronica/dnd.directive';
import { CardModule } from 'primeng/card';
import { TreeModule } from 'primeng/tree';
import { TreeTableModule } from 'primeng/treetable';
import { TreeNode } from 'primeng/api';



import { AgendaComponent } from './Medicina/pages/agenda/agenda.component';
import { PacientesComponent } from './Medicina/pages/pacientes/pacientes.component';
import { ReportesComponent } from './Medicina/pages/reportes/reportes.component';
import { HistoriaClinicaComponent } from './Medicina/pages/historia-clinica/historia-clinica.component';
import { NuevaConsultaComponent } from './Medicina/pages/nueva-consulta/nueva-consulta.component';
import { NuevoIngresoComponent } from './Medicina/pages/nuevo-ingreso/nuevo-ingreso.component';
import { StepsModule } from 'primeng/steps';

import { MultiSelectModule } from 'primeng/multiselect';
import { SelectButtonModule } from 'primeng/selectbutton';

import { DiaDetCauAccComponent } from './Request/dia-det-cau-acc/dia-det-cau-acc.component';
import { AddCauAccAudComponent } from './Request/add-cau-acc-aud/add-cau-acc-aud.component';

import { PickListModule } from 'primeng/picklist';
import { ProgressSpinnerModule } from 'primeng/progressspinner';

import { RadioButtonModule } from 'primeng/radiobutton';
import { CheckboxModule } from 'primeng/checkbox';
import { InputSwitchModule } from "primeng/inputswitch";

import { ConsultaComponent } from './Directorio/consulta/consulta.component';
import { MantenimientoComponent } from './Directorio/mantenimiento/mantenimiento.component';

import { AdminAtribComponent } from './AdministracionSic/front/admin-atrib/admin-atrib.component';
import { AdminUserComponent } from './AdministracionSic/front/admin-user/admin-user.component';
import { AdminMenusComponent } from './AdministracionSic/front/admin-menus/admin-menus.component';
import { AdminCargoComponent } from './AdministracionSic/front/admin-cargo/admin-cargo.component';
import { AdminAccesosComponent } from './AdministracionSic/front/admin-accesos/admin-accesos.component';
import { AdminPermisosComponent } from './AdministracionSic/front/admin-permisos/admin-permisos.component';

import { RptConsolidadoComponent } from './AdministracionSic/reports/rpt-consolidado/rpt-consolidado.component';
import { RptIndividualComponent } from './AdministracionSic/reports/rpt-individual/rpt-individual.component';
import { RptMasivoComponent } from './AdministracionSic/reports/rpt-masivo/rpt-masivo.component';
import { Listcomplaints74Component } from './Complaints/List-Complains-74/listcomplaints74.component';
import { LoadHoursComponent } from './Personal/front/load-hours/load-hours.component';
import { PreviewHoursComponent } from './Personal/front/preview-hours/preview-hours.component';
import { ReportHoursComponent } from './Personal/front/report-hours/report-hours.component';
import { ReportBuzonComponent } from './Buzon/front/report-buzon/report-buzon.component';
//import { ListProcesosComponent } from './databalance/list-procesos/list-procesos.component';
import { RiesIntegRiskComponent } from './Risks/ries-integ-risk/ries-integ-risk.component';
import { SegurInforRiskComponent } from './Risks/segur-infor-risk/segur-infor-risk.component';
import { VyariskComponent } from './Risks/vyarisk/vyarisk.component';
import { ConsultavyaComponent } from './Risks/consultavya/consultavya.component';
import { MantenimientovyaComponent } from './Risks/mantenimientovya/mantenimientovya.component';
import { AddRiskIntComponent } from './Risks/ries-integ-risk/add-risk-int/add-risk-int.component';
import { ValRiskIntComponent } from './Risks/ries-integ-risk/val-risk-int/val-risk-int.component';
import { IdentRiskIntComponent } from './Risks/ries-integ-risk/ident-risk-int/ident-risk-int.component';
import { AnaValRiskIntComponent } from './Risks/ries-integ-risk/ana-val-risk-int/ana-val-risk-int.component';
import { AddRiskSegComponent } from './Risks/segur-infor-risk/add-risk-seg/add-risk-seg.component';
import { AnaRiskSegComponent } from './Risks/segur-infor-risk/ana-risk-seg/ana-risk-seg.component';
import { IdenRiskSegComponent } from './Risks/segur-infor-risk/iden-risk-seg/iden-risk-seg.component';
import { ValRiskSegComponent } from './Risks/segur-infor-risk/val-risk-seg/val-risk-seg.component';
import { CumplimientoComponent } from './Risks/cumplimiento/cumplimiento.component';
import { ReeRiskIntComponent } from './Risks/ries-integ-risk/ree-risk-int/ree-risk-int.component';
import { ReeRiskSegComponent } from './Risks/segur-infor-risk/ree-risk-seg/ree-risk-seg.component';
import { UploadPlanComponent } from './Risks/upload-plan/upload-plan.component';
import { ReporteRiskXComponent } from './Risks/reporte-risk-x/reporte-risk-x.component';
import { ReportsReqUsrProcesoComponent } from './Request/reports-req-usr-proceso/reports-req-usr-proceso.component';

import { CargaComponent } from './Cobranzas/front/carga/carga.component';
import { GestionComponent } from './Cobranzas/front/gestion/gestion.component';
import { PrevioComponent } from './Cobranzas/front/previo/previo.component';
import { ReportecredComponent } from './Cobranzas/front/reportecred/reportecred.component';
import { GestiontcComponent } from './CobranzasTC/front/gestiontc/gestiontc.component';
import { CargatcComponent } from './CobranzasTC/front/cargatc/cargatc.component';
import { PreviotcComponent } from './CobranzasTC/front/previotc/previotc.component';
import { ReportetcComponent } from './CobranzasTC/front/reportetc/reportetc.component';
import { ListIngSegInfComponent } from './Risks/segur-infor-risk/list-ing-seg-inf/list-ing-seg-inf.component';
import { TraRiskSegComponent } from './Risks/segur-infor-risk/tra-risk-seg/tra-risk-seg.component';
import { ChargedocsegComponent } from './Risks/segur-infor-risk/chargedocseg/chargedocseg.component';
import { EvidenciasegComponent } from './Risks/segur-infor-risk/evidenciaseg/evidenciaseg.component';
import { PretraRiskSegComponent } from './Risks/segur-infor-risk/pretra-risk-seg/pretra-risk-seg.component';
import { CatRiskSegComponent } from './Risks/segur-infor-risk/cat-risk-seg/cat-risk-seg.component';
import { ReporterisksegComponent } from './Risks/segur-infor-risk/reporteriskseg/reporteriskseg.component';
import { ListComplainsAnulaComponent } from './Complaints/list-complains-anula/list-complains-anula.component';




// Pass the fusioncharts library and chart modules
const routes: Routes = [

    {
        path: 'boards',
        component: ScrumboardComponent,
        resolve: {
            scrumboard: ScrumboardService
        }
    },

    {
        path: 'boards/:id',
        component: ScrumboardComponent,
        resolve: {
            scrumboard: ScrumboardService
        }
    },

    {
        path: 'boards/1/:boardUri',
        component: AddRisksComponent,
        resolve: {
            board: BoardResolve
        }
    },


    {
        path: 'boards/2/:boardUri',
        component: ListRiskAnaComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/3/:boardUri',
        component: ListRiskTraComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/4/:boardUri',
        component: SegRisksComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/5/listrisk',
        component: ListRiskIngComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/5/anarisk',
        component: AnaRisksComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/5/trarisk',
        component: TraRisksComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/6/editrisk/:id',
        component: EditRiskComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        /*path: 'boards/2/:boardUri',
        component: ListRiskAnaComponent,*/
        path: 'boards/5/:boardUri',
        component: AddComplaintComponent,
        resolve: {
            board: BoardResolve
        }
    },
    //menu hijo en HIJO
    /*{
        path: 'boards/80/:boardUri',
        component: ScrumboardComponent,
        resolve: {
            scrumboard: ScrumboardService
        }
    },*/
    //AQUI SE AGREGo GESTION INTEGRAL /boards/id tabla/

    {
        path: 'boards/80/:boardUri',
        component: GestionRiskComponent,
        resolve: {
            board: BoardResolve
        }
    },
    //AQUI SE AGREGo GESTION oportunidades /boards/id tabla/
    {
        path: 'boards/81/:boardUri',
        component: GestionOpoComponent,
        resolve: {
            board: BoardResolve
        }
    },
    //AQUI SE AGREGo RIESGOS INTEGRALES /boards/id tabla/    
    {
        path: 'boards/82/:boardUri',
        component: RiesIntegRiskComponent,
        resolve: {
            board: BoardResolve
        }
    },
    //AQUI SE AGREGo seguridad de la informacion /boards/id tabla/    
    {
        path: 'boards/83/:boardUri',
        component: SegurInforRiskComponent,
        resolve: {
            board: BoardResolve
        }
    },
    //AQUI SE AGREGo seguridad de la informacion /boards/id tabla/    
    {
        path: 'boards/84/:boardUri',
        component: VyariskComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/85/:boardUri',
        component: ConsultavyaComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/86/:boardUri',
        component: MantenimientovyaComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/87/:boardUri',
        component: AddRiskIntComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/88/:boardUri',
        component: ValRiskIntComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/89/:boardUri',
        component: IdentRiskIntComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/90/:boardUri',
        component: AnaValRiskIntComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/91/:boardUri',
        component: AddRiskSegComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/92/:boardUri',
        component: ValRiskSegComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/109/:boardUri',
        component: TraRiskSegComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/98/:boardUri',
        component: PretraRiskSegComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/93/:boardUri',
        component: IdenRiskSegComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/106/:boardUri',
        component: CatRiskSegComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/94/:boardUri',
        component: AnaRiskSegComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/99/:boardUri',
        component: CumplimientoComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/100/:boardUri',
        component: ReeRiskIntComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/101/:boardUri',
        component: ReeRiskSegComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/102/:boardUri',
        component: UploadPlanComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/103/:boardUri',
        component: ReporteRiskXComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/104/:boardUri',
        component: ListIngSegInfComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/105/:boardUri',
        component: ChargedocsegComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/107/:boardUri',
        component: ReporterisksegComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/5/liscomplaint',
        component: ListcomplaintsComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/6/:boardUri',        
        component: ListcomplaintsComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/7/editcomplain',
        component: AddresponsableComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/7/editasg',
        component: AnaComplainComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/7/:boardUri',
        component: Listcomplaints2Component,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/8/editacciones',
        component: EditComplainComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/8/:boardUri',
        component: Listcomplaints3Component,
        resolve: {
            board: BoardResolve
        }
    },


    {
        path: 'boards/9/aprcomplain',
        component: AprComplaintComponent,
        resolve: {
            board: BoardResolve
        }
    },


    {
        path: 'boards/9/:boardUri',
        component: Listcomplaints4Component,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/74/:boardUri',
        component: Listcomplaints74Component,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/10/:boardUri',
        component: Listcomplaints5Component,
        resolve: {
            board: BoardResolve
        }
    },


    {
        path: 'boards/11/:boardUri',
        component: ReporteComponent,
        resolve: {
            board: BoardResolve
        }
    },

    //Consulta de Riesgos
    {
        path: 'boards/23/:boardUri',
        component: QryRiskListComponent,
        resolve: {
            board: BoardResolve
        }
    },


    {
        path: 'boards/24/:boardUri',
        component: ChargeDocComponent,
        resolve: {
            board: BoardResolve
        }
    },


    //***************************DATABALANCE****************************** */
    {
        path: 'boards/data/create/:id',
        component: CreateActivityComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/12/:boardUri',
        component: CreateActivityComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/13/:boardUri',
        component: ListActivityPenComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/data3/fill',
        component: FillActComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/data3/fill/:id',
        component: FillActComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/14/:boardUri',
        component: ListPorAprobar,
        resolve: {
            board: BoardResolve
        }
    },


    {
        path: 'boards/data5/apr',
        component: AprActComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/15/:boardUri',
        component: ListDeterminaCausasComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/16/:boardUri',
        component: ListActivityComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/data7/CYA',
        component: AddCausasComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/17/:boardUri',
        component: ListAprCausasComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/18/:boardUri',
        component: ListAprobadasCaComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/19/:boardUri',
        component: ListAceptadasReqComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/data10/tables',
        component: TablesComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/20/:boardUri',
        component: ListAprReqEarComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/data11/query',
        component: QueryActComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/21/:boardUri',
        component: ReportesDbComponent,
        resolve: {
            board: BoardResolve
        }
    },
    //Reporte consolidado Mensual
    {
        path: 'boards/data12/rptConMen',
        component: RptConMenComponent,
        resolve: {
            board: BoardResolve
        }
    },

    //Reporte de actividades
    {
        path: 'boards/data13/rptPorAct',
        component: RptPorActComponent,
        resolve: {
            board: BoardResolve
        }
    },

    //Reporte de Presupuesto
    {
        path: 'boards/data13/rptPre',
        component: RptDePreComponent,
        resolve: {
            board: BoardResolve
        }
    },

    //Reporte de Causas y Acciones
    {
        path: 'boards/data14/rptCauAcc',
        component: RptCauAccComponent,
        resolve: {
            board: BoardResolve
        }
    },

    //Reporte Cumplimiento Proceso
    {
        path: 'boards/data14/rptCumPro',
        component: RptCumProComponent,
        resolve: {
            board: BoardResolve
        }
    },

    //Reporte Exceso de gasto
    {
        path: 'boards/data15/rptActExcGas',
        component: RptActExcGasComponent,
        resolve: {
            board: BoardResolve
        }
    },

    //Configuracion cierre mes
    {
        path: 'boards/22/:boardUri',
        component: CfgCierreMesComponent,
        resolve: {
            board: BoardResolve
        }
    },

    //Creacion de requerimiento
    {
        path: 'boards/25/:boardUri',
        component: CreateRequestComponent,
        resolve: {
            board: BoardResolve
        }
    },

    //Listar Causas y acciones Requerimiento
    {
        path: 'boards/26/:boardUri',
        component: ListDetCauAccComponent,
        resolve: {
            board: BoardResolve
        }
    },

    //Determinar Acciones Req
    {
        path: 'boards/data/acciones_req',
        component: AddAccReqComponent,
        resolve: {
            board: BoardResolve
        }
    },

    //Determinar Causas y Acciones Req
    {
        path: 'boards/data/causa_acciones_req',
        component: AddCauAccReqComponent,
        resolve: {
            board: BoardResolve
        }
    },

    //Aprobar Causas y Acciones Aud
    {
        path: 'boards/data/causa_acciones_aud',
        component: AddCauAccAudComponent,
        resolve: {
            board: BoardResolve
        }
    },

    //Listar Causas y Acciones Req
    {
        path: 'boards/28/:boardUri',
        component: ListAprCyaReqComponent,
        resolve: {
            board: BoardResolve
        }
    },

    //Listar determinacion de riesgos
    {
        path: 'boards/27/:boardUri',
        component: ListDetRioReqComponent,
        resolve: {
            board: BoardResolve
        }
    },

    //Determinar Causas y Acciones Req
    {
        path: 'boards/data/det-rie-opor',
        component: EditRequestComponent,
        resolve: {
            board: BoardResolve
        }
    },

    //Reportar cumplimientos de acciones
    {
        path: 'boards/30/:boardUri',
        component: ListRepCluReqComponent,
        resolve: {
            board: BoardResolve
        }
    },

    //Aprobar cumplimientos de acciones
    {
        path: 'boards/29/:boardUri',
        component: ListAprCluReqComponent,
        resolve: {
            board: BoardResolve
        }
    },

    //Reporte de Requerimientos
    {
        path: 'boards/45/:boardUri',
        component: ReportsReqComponent,
        resolve: {
            board: BoardResolve
        }
    },
    //Reporte de Requerimientos por usuario logueado
    {
        path: 'boards/54RPH/:boardUri',
        component: ReportsReqUsrProcesoComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/46/:boardUri',
        component: BackrequestComponent,
        resolve: {
            board: BoardResolve
        }
    },

    //****************************CONTRATOS****************************** */

    //COnsulta contractos
    {
        path: 'boards/31/:list/:rol',
        component: ListContractsComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/32/:list/:rol',
        component: ListAdendumsComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/33/:list/:rol',
        component: ListAdendumsComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/34/:list/:rol',
        component: ListConveniosComponent,
        resolve: {
            board: BoardResolve
        }
    },

    //COnsulta contractos
    {
        path: 'boards/39/:list/:rol',//CONTRATOS
        component: ListContractsComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/40/:list/:rol',//ADENDUM
        component: ListAdendumsComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/41/:list/:rol',//FINIQUITO
        component: ListAdendumsComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/42/:list/:rol',//CONVENIOS
        component: ListConveniosComponent,
        resolve: {
            board: BoardResolve
        }
    },
    /*{//SAMPLE MENU ANIDADO
        path: 'boards/42/menu',
        component: ListFiniquitosComponent,
        resolve: {
            board: BoardResolve
        }
    },*/
    //Reportes contratos
    {
        path: 'boards/44/listreportes',
        component: GraphicsContractsComponent,
        resolve: {
            board: BoardResolve
        }
    },

    //Gráficos Balance
    {
        path: 'boards/35/:boardUri',
        component: GraphicsComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/data/detailmes',
        component: GraphicsdetailmesComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/38/:boardUri',
        component: GlpiReporteComponentComponent,
        resolve: {
            board: BoardResolve
        }
    },



    //****************************GESTION DOCUMENTAL****************************** */
    {
        path: 'boards/36/:boardUri',
        //component:CreateDocComponent,
        loadChildren: () => import('./GestionDocumental/front/create-doc/create-doc.module').then(m => m.CreateDocModule)
    },
    /*{//INGRESAR DOCUMENTOS
        path: 'boards/36/:boardUri',
        component: CreateDocComponent,
        resolve: {
            board: BoardResolve
        }
    },*/

    {//BUSCAR DOCUMENTOS
        path: 'boards/37/:boardUri',
        component: SearchDocComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {//BUSCAR RESOLUCIONES
        path: 'boards/reso/:boardUri',
        component: Search2DocComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {//VISOR PDF
        path: 'boards/37/doc/:path/:filename',
        component: VisorComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {//VISOR PDF ADOBE
        path: 'boards/37/doc/:Document',
        component: VisorDocComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/47/:boardUri',
        component: AprobVerComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/47/:boardUri/:document/:estado',
        component: AprobVerComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/48/:boardUri',
        component: ModifyDocComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/49/:boardUri',
        component: ReportsComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/58/:boardUri',
        component: CargarFirmaElecComponent,
        resolve: {
            board: BoardResolve
        }
    },
    /*{
        path: 'boards/50/:boardUri',
        component: AdminCertificadoComponent,
        resolve: {
            board: BoardResolve
        }
    },*/

    {
        path: 'boards/43/:boardUri',
        component: SettingsComponent,
        loadChildren: () => import('./GestionDocumental/front/settings/settings.module').then(m => m.SettingsModule)
    },

    //****************************MEDICINA****************************** */
    {
        path: 'boards/59/:boardUri',
        component: AgendaComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/60/:boardUri',
        component: PacientesComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/60/pacientes/historia/:id',
        component: HistoriaClinicaComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/60/pacientes/consulta/:id',
        component: NuevaConsultaComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/60/pacientes/ingreso/:id',
        component: NuevoIngresoComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/61/:boardUri',
        component: ReportesComponent,
        resolve: {
            board: BoardResolve
        }
    },

    // Cambio para ingresar menu de inventarios de sistemas de las informacion
    /*{
        path: 'boards/70/:boardUri',
        component: ReportesComponent,
        resolve: {
            board: BoardResolve
        }
    },*/

    {
        path: 'boards/70/:boardUri',
        component: RiskInvIngComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/71/:boardUri',
        component: RiskListInvComponent,
        resolve: {
            board: BoardResolve
        }
    },


    {
        path: 'boards/72/:boardUri',
        component: ConsultaComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/73/:boardUri',
        component: MantenimientoComponent,
        resolve: {
            board: BoardResolve
        }
    },

    //******************** Administracion interna del Sic *************************** */
    {
        path: 'boards/ADMC/:boardUri',
        component: AdminCargoComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/ADM4/:boardUri',
        component: AdminMenusComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/ADMU/:boardUri',
        component: AdminUserComponent,
        resolve: {
            board: BoardResolve
        }
    },
    {
        path: 'boards/ADMA/:boardUri',
        component: AdminAtribComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/ADM3/:boardUri',
        component: AdminAccesosComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/ADM5/:boardUri',
        component: RptConsolidadoComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/ADM6/:boardUri',
        component: RptIndividualComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/ADM7/:boardUri',
        component: RptMasivoComponent,
        resolve: {
            board: BoardResolve
        }
    },

    // {
    //     path: 'boards/PROC/:boardUri',
    //     component: ListProcesosComponent,
    //     resolve: {
    //         board: BoardResolve
    //     }
    // },

    //******************** Administracion Horas Empleados *************************** */

    {
        path: 'boards/HOR/:boardUri',
        component: LoadHoursComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/Preview/:boardUri',
        component: PreviewHoursComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/REP/:boardUri',
        component: ReportHoursComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/REPBU/:boardUri',
        component: ReportBuzonComponent,
        resolve: {
            board: BoardResolve
        }
    },

    //******************** COBRANZAS *************************** */
    {
        path: 'boards/75/:boardUri',
        component: CargaComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/76/:boardUri',
        component: GestionComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/Previo/:boardUri',
        component: PrevioComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/77/:boardUri',
        component: ReportecredComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/95/:boardUri',
        component: CargatcComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/96/:boardUri',
        component: GestiontcComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/Previotc/:boardUri',
        component: PreviotcComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/97/:boardUri',
        component: ReportetcComponent,
        resolve: {
            board: BoardResolve
        }
    },

    {
        path: 'boards/110/:boardUri',        
        component: ListComplainsAnulaComponent,        
        resolve: {
            board: BoardResolve
        }
    },

    //******************** Administracion interna del Sic *************************** */
    {
        path: '**',
        redirectTo: 'login' 
    },

    
];


FullCalendarModule.registerPlugins([
    dayGridPlugin
]);

@NgModule({
    declarations: [
        ScrumboardComponent,
        ScrumboardBoardComponent,
        ScrumboardBoardListComponent,
        ScrumboardBoardCardComponent,
        ScrumboardBoardEditListNameComponent,
        ScrumboardBoardAddCardComponent,
        ScrumboardBoardAddListComponent,
        ScrumboardCardDialogComponent,
        ScrumboardLabelSelectorComponent,
        ScrumboardEditBoardNameComponent,
        ScrumboardBoardSettingsSidenavComponent,
        ScrumboardBoardColorSelectorComponent,

        AddRisksComponent,
        AddComplaintComponent,
        AddresponsableComponent,
        AnaRisksComponent,
        AnaComplainComponent,
        DiaRisksComponent,
        DiaRisks2Component,
        DiaAnaComponent,
        DiaComplainComponent,
        ReporteComponent,
        ComRisksComponent,
        TraRisksComponent,
        SegRisksComponent,
        ChargeDocComponent,
        ListRiskIngComponent,
        ListcomplaintsComponent,
        Listcomplaints2Component,
        Listcomplaints3Component,
        Listcomplaints4Component,
        Listcomplaints74Component,
        Listcomplaints5Component,
        ListRiskAnaComponent,
        GestionRiskComponent,
        GestionOpoComponent,
        ListRiskTraComponent,
        EditRiskComponent,
        EditComplainComponent,
        AprComplaintComponent,
        CreateActivityComponent,
        ListActivityPenComponent,
        FillActComponent,
        AprActComponent,
        MaterialFileUploadComponent,
        ListDeterminaCausasComponent,
        ListPorAprobar,
        ListActivityComponent,
        AddCausasComponent,
        ListAprCausasComponent,
        DiaAprCausasComponent,
        ListAprobadasCaComponent,
        TablesComponent,
        DiaAprReqComponent,
        ListAceptadasReqComponent,
        DiaAprRepAceComponent,
        DiaAgrEntComponent,
        ListAprReqEarComponent,
        DiaAprReqEarComponent,
        DiaCerReqEarComponent,
        DiaAprRecReqComponent,
        EditproductoComponent,
        QueryActComponent,
        RptConMenComponent,
        ReportesDbComponent,
        RptPorActComponent,
        RptDePreComponent,
        CfgCierreMesComponent,
        QryRiskListComponent,

        RiskListInvComponent,
        RiskInvIngComponent,

        CreateRequestComponent,
        ListDetCauAccComponent,
        AddCauAccReqComponent,
        ListAprCyaReqComponent,
        DiaAprCyaReqComponent,
        ListDetRioReqComponent,
        EditRequestComponent,
        ListAprCluReqComponent,
        ListRepCluReqComponent,
        DiaAprCluReqComponent,
        AddAccReqComponent,
        GraphicsComponent,
        GraphicsContractsComponent,
        GraphicsdetailmesComponent,
        RptCauAccComponent,
        RptCumProComponent,
        ListContractsComponent,
        ListAdendumsComponent,
        ListFiniquitosComponent,
        ListConveniosComponent,
        GlpiReporteComponentComponent,
        RptCauAccReqComponent,
        SettingsComponent,
        ReportsReqComponent,
        BackrequestComponent,
        SearchDocComponent,
        AprobVerComponent,
        ModifyDocComponent,
        VisorComponent,
        VisorDocComponent,
        RptActExcGasComponent,
        ReportsComponent,
        DiaCrearAnioComponent,
        CargarFirmaElecComponent,
        DndDirective,
        ReportesComponent,
        PacientesComponent,
        AgendaComponent,
        HistoriaClinicaComponent,
        NuevaConsultaComponent,
        NuevoIngresoComponent,
        DiaDetCauAccComponent,
        AddCauAccAudComponent,
        AdminMenusComponent,
        AdminCargoComponent,
        AdminAccesosComponent,
        AdminAtribComponent,
        AdminUserComponent,
        AdminPermisosComponent,
        RptConsolidadoComponent,
        RptIndividualComponent,
        RptMasivoComponent,
        Search2DocComponent,
        ConsultaComponent,
        MantenimientoComponent,
        LoadHoursComponent,
        PreviewHoursComponent,
        ReportsReqUsrProcesoComponent,
        // ListProcesosComponent,
        SegurInforRiskComponent,
        RiesIntegRiskComponent,
        VyariskComponent,
        ConsultavyaComponent,
        MantenimientovyaComponent,
        AddRiskIntComponent,
        ValRiskIntComponent,
        IdentRiskIntComponent,
        AnaValRiskIntComponent,
        AddRiskSegComponent,
        AnaRiskSegComponent,
        IdenRiskSegComponent,
        ValRiskSegComponent,
        CumplimientoComponent,
        ReeRiskIntComponent,
        ReeRiskSegComponent,
        UploadPlanComponent,
        ReporteRiskXComponent,
        ReportsReqUsrProcesoComponent,
        CargaComponent,
        GestionComponent,
        PrevioComponent,
        ReportecredComponent,
        GestiontcComponent,
        CargatcComponent,
        PreviotcComponent,
        ReportetcComponent,
        ListIngSegInfComponent,
        TraRiskSegComponent,
        ChargedocsegComponent,
        EvidenciasegComponent,
        PretraRiskSegComponent,
        CatRiskSegComponent,
        ReporterisksegComponent,
        ListComplainsAnulaComponent
    ],
    imports: [
        CommonModule,
        CardModule,
        BrowserModule,
        RouterModule.forRoot(routes),
        NgApexchartsModule,
        ChartsModule,
        MatButtonToggleModule,
        MatPaginatorModule,
        MatExpansionModule,
        MatStepperModule,
        MatButtonModule,
        MatCheckboxModule,
        MatChipsModule,
        MatDatepickerModule,

        MatDialogModule,
        MatSlideToggleModule,
        MatBadgeModule,
        MatFormFieldModule,
        MatIconModule,
        MatInputModule,
        MatListModule,
        MatMenuModule,
        MatProgressBarModule,
        MatProgressSpinnerModule,
        MatRippleModule,
        MatSidenavModule,
        MatToolbarModule,
        MatTooltipModule,
        NgxDnDModule,
        FuseSharedModule,
        FuseConfirmDialogModule,
        FuseMaterialColorPickerModule,
        MatSelectModule,
        MatRadioModule,
        MatTableModule,
        CurrencyMaskModule,
        BrowserAnimationsModule,
        MatTabsModule,
        ToastModule,
        TableModule,
        ToolbarModule,
        ButtonModule,
        ConfirmDialogModule,
        DialogModule,
        InputTextModule,
        DropdownModule,
        ListboxModule,
        InputNumberModule,
        TooltipModule,
        PanelModule,
        FileUploadModule,
        FullCalendarModule,
        CalendarModule,
        MatAutocompleteModule,
        InputTextareaModule,
        DividerModule,
        BlockUIModule,
        TabMenuModule,
        TieredMenuModule,
        PanelMenuModule,
        ChipsModule,
        AutoCompleteModule,
        NgxCSVtoJSONModule,
        PdfViewerModule,
        InlineSVGModule.forRoot(),
        BadgeModule,
        TabViewModule,
        CardModule,
        StepsModule,
        CheckboxModule,
        MultiSelectModule,
        SelectButtonModule,
        TreeModule,
        PickListModule,
        RadioButtonModule,
        TreeTableModule,
        ProgressSpinnerModule,
        InputSwitchModule,
        CheckboxModule,

    ],
    providers: [
        ScrumboardService,
        BoardResolve,
        RiskService,
        DataBalanceService,
        GlpiService,
        DatePipe,
        EditComplainComponent,
        ConfirmationService,
        MessageService],
    entryComponents: [ScrumboardCardDialogComponent],
    bootstrap: [ScrumboardComponent]
})
export class ScrumboardModule {
}
