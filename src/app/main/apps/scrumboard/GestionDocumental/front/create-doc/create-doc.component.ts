import { DatePipe } from '@angular/common';
import { Component, OnInit,HostListener, ViewEncapsulation, ViewChild  } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ConfirmationService, MenuItem } from 'primeng/api';
import { MessageService } from 'primeng/api';
import { FileUpload } from 'primeng/fileupload';
import { first } from 'rxjs/operators';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { ListDocsService } from '../../servicios/list-docs.service';
import Swal from 'sweetalert2';
import { fuseAnimations } from 'src/@fuse/animations';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
import { Steps } from 'primeng/steps';

@Component({
  selector: 'app-create-doc',
  templateUrl: './create-doc.component.html',
  styleUrls: ['./create-doc.component.scss'],
  animations   : fuseAnimations,
  providers: [MessageService,ConfirmationService],
  encapsulation: ViewEncapsulation.None 
})
export class CreateDocComponent implements OnInit {
  items: MenuItem[];
  //activeIndex = 0;
  blocked: boolean;
  docDialog: boolean;
  docDialogPermisos: boolean;
  docDialogNV: boolean;
  titlePage: String;
  currentUser: any;
  readOnly: boolean;
  isNew: boolean;
  listDocumentsUpload: any;
  listFileUpload: any;
  listFileDigUpload: any;
  selectedDocs: any[];
  selectedTipDoc : any;
  selectedTipoVersion:any;
  selectedPermiso : any;
  totalRecords: number=2;
  document : any;
  documents : any[];
  documentsFiles: any[];
  siglasTipDoc : string;
  siglasProcesos : string;

  listProcesos: any[];
  listTipoDoc: any[];
  listDocEsp: any[];
  listPermisos: any[];
  listOficinas: any[];
  listPermisosCargos : any[];
  listTipoVersion: any[];
  selectedPermisosCargos : any[];

  listProcesosTmp: any[];
  listTipoDocTmp: any[];
  listDocEspTmp: any[]
  listPermisosTmp: any[];
  results : any[];

  titulo: string;
  submitted: boolean;
  isSelectedTipoDoc: boolean;
  mostrarLibro : boolean;

  selectedPro:any;
  selectedProTipDocEsp:any;
  selectedAgencia:any;

  padre: any;

  numero_documento: string;
  
  @ViewChild('stepper', {static: true}) stepper: Steps;
  constructor(
    private confirmationService: ConfirmationService,
    private messageService: MessageService,
    private authenticationService: AuthenticationService,
    private datePipe: DatePipe,
    private route: ActivatedRoute

  ) {
    this.docDialog = false;
    this.blocked = false;
    this.titlePage = 'CREACIÓN DOCUMENTO';
  }

  @HostListener('window:focus', ['$event'])
  onFocus(event: 	FocusEvent): void {
    //this.blocked = false;
  }

  @HostListener('window:blur', ['$event'])
  onBlur(event: 	FocusEvent): void {
    //this.blocked = true;
  }

  ngOnInit(): void {
    
    console.log("aquiiiiiiiiiiiiiiiiiiiiii");
    this.items = [{
      label: 'Cargar archivos',
      routerLink: 'upload-component',
      tabindex:'0',
      /*command: (event: any) => {
        this.activeIndex = 0;
        this.messageService.add({severity:'info', summary:'First Step', detail: event.item.label});
      }*/
  },
  {
      label: 'Archivos cargados',
      routerLink: 'list-files-component',
      tabindex:'1'
  },
  {
      label: 'Tipo',
      routerLink: 'sel-type-component',
      tabindex:'2'
  },
  {
      label: 'Registro',
      routerLink: 'reg-component',
      tabindex:'3'
  },
  {
      label: 'Documentos - Versiones',
      routerLink: 'document-component',
      tabindex:'4'
  }


];

    this.blocked = true;
    this.listFileDigUpload = [];
    this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0];
    console.log('ESTE ES EL USUARIO: ',this.currentUser)
    //console.log(this.currentUser);

    this.readOnly = false;
    console.log('ESTE ES EL USUARIO: ',this.currentUser.username)
    this.blocked = false;

    //this.stepper.activeIndexChange.emit(0);
    //console.log(this.stepper);
  
  }

  public stepperChanged(step) {
    console.log(step);

    console.log(Number(2.2));

  }
  
}
