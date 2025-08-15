import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ConfirmationService, MessageService } from 'primeng/api';
import { first } from 'rxjs/operators';
import { ListDocsService } from '../../servicios/list-docs.service';

@Component({
  selector: 'app-admin-perm',
  templateUrl: './admin-perm.component.html',
  styleUrls: ['./admin-perm.component.scss'],
  providers: [MessageService,ConfirmationService]
})
export class AdminPermComponent implements OnInit {
  nameTable: string = 'Permisos'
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
  permisos_adicionales : any[];

  constructor(private messageService: MessageService, 
    private confirmationService : ConfirmationService,
    private _formBuilder: FormBuilder,
    public service:ListDocsService
    ) { }

  ngOnInit(): void {
    this.registro = {};
    this.initForms();
    this.initList();
    this.permisos_adicionales = [{name : 'SI', value : 'S'},{name : 'NO', value : 'N'}];
  }

  initForms(){
    this.form1 = this._formBuilder.group({
      name: ['', Validators.required],
      adicional: ['', Validators.required],
    });
  }

  initList(){
    this.selectedObj = null;
    this.listTable = null;
    this.getPermisos();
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
    console.log(registro);
    this.confirmationService.confirm({
      message: 'Esta seguro de Eliminar el Permiso?',
      header: 'Confirmación',
      icon: 'pi pi-exclamation',
      accept: () => {
        this.service.deletePermiso(this.registro)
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
        this.service.editPermiso(this.registro)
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
        this.service.savePermiso({nombre:this.form1.get('name').value})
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

  getPermisos(){
    this.blocked = true;
    this.listTable = null;
    this.service.listPermisos()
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
