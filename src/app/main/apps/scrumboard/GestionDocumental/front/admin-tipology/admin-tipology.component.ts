import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ConfirmationService, MessageService } from 'primeng/api';
import { first } from 'rxjs/operators';
import { ListDocsService } from '../../servicios/list-docs.service';

@Component({
  selector: 'app-admin-tipology',
  templateUrl: './admin-tipology.component.html',
  styleUrls: ['./admin-tipology.component.scss'],
  providers: [MessageService,ConfirmationService]
})
export class AdminTipologyComponent implements OnInit {
  nameTable: string = 'Tipologias'
  listTable: any = [];
  totalRecords: number = 0;
  selectedObj: any;
  first: number = 0;
  last: number = 0;
  viewDialog: boolean = false;
  hideBtnSave: boolean = false;
  name: string = "";
  registro : any;
  isEdit : boolean;
  form1: FormGroup;
  blocked: boolean;
  mostrar_libro : any[];

  constructor(private messageService: MessageService, 
    private confirmationService : ConfirmationService,
    private _formBuilder: FormBuilder,
    public service:ListDocsService
    ) { }

  ngOnInit(): void {
    this.registro = {};
    this.initForms();
    this.initList();
    this.mostrar_libro = [{name : 'SI', value : 'S'},{name : 'NO', value : 'N'}];
  }

  initForms(){
    this.form1 = this._formBuilder.group({
      name: ['', Validators.required],
      adicional: ['', Validators.required],
      siglas: ['', Validators.required],
    });
  }

  initList(){
    this.selectedObj = null;
    this.registro = null;
    this.listTable = null;
    this.getTipoDocuments();
  }

  loadTable(event) {
    console.log('este es el evento:', event)
  }

  openNew(registro : any) {
    this.registro = {};
    this.isEdit = false;
    this.viewDialog = true;
  }

  openEdit(registro : any) {
    this.isEdit = true;
    this.viewDialog = true;
    this.registro = registro;
  }

  deleteRegistro(registro : any){
    this.confirmationService.confirm({
      message: 'Esta seguro de Eliminar el Tipo de Documento?',
      header: 'Confirmación',
      icon: 'pi pi-exclamation',
      accept: () => {
        this.service.deleteTypeDoc(registro)
        .subscribe(
            data => {           
              this.blocked = false;
              console.log(data);
              this.viewDialog = false;
              this.messageService.add({severity:'success', summary: 'Ok', detail: data.mensaje, life: 5000}) ;
              this.initList();
            },
            error => {
              this.blocked = false;
              console.log("error mao: ",error);
              this.viewDialog = false;
            });
      }
    });
  }

  save() {
    if(this.form1.invalid){
      this.viewDialog=false;
      this.messageService.add({severity:'err', summary: 'Error', detail: 'No se han validado los campos', life: 5000}) ;
      this.viewDialog=true;

    }
    else{
      this.blocked = true;
      console.log('este es el valor',this.form1.get('name').value);
      if(this.isEdit){
        this.service.editTypeDoc(this.registro)
        .subscribe(
            data => {           
              this.blocked = false;
              console.log(data);
              this.viewDialog = false;
              this.messageService.add({severity:'success', summary: 'Ok', detail: data.mensaje, life: 5000}) ;
              this.initList();
            },
            error => {
              this.blocked = false;
              console.log("error mao: ",error);
              this.viewDialog = false;
            });
      }else{
        this.service.saveTypeDoc({nombre:this.form1.get('name').value , siglas:this.form1.get('siglas').value})
        .subscribe(
            data => {           
              this.blocked = false;
              console.log(data);
              this.viewDialog = false;
              this.messageService.add({severity:'success', summary: 'Ok', detail: data.mensaje, life: 5000}) ;
              this.initList();
            },
            error => {
              this.blocked = false;
              console.log("error mao: ",error);
              this.viewDialog = false;
            });
      }
    }
  }

  getTipoDocuments(){
    this.blocked = true;
    this.listTable = null;
    this.service.listTypeDoc('%')
                        .pipe(first())
                        .subscribe(
                            data => {
                                this.listTable = data.data.items;
                                this.blocked = false;
                            },
                            error => {
                              this.listTable = [];
                              this.blocked = false;
                              console.log("ERROOOOOOORRRRRRR: "+error);

                            });
  }

  validateFields() {
    return false;
  }

  hideDialog(){
    this.viewDialog=false;   
    this.initList();
  }
}
