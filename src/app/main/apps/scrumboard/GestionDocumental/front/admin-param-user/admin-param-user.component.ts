import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ConfirmationService, LazyLoadEvent, MessageService } from 'primeng/api';
import { first } from 'rxjs/operators';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { ListDocsService } from '../../servicios/list-docs.service';

@Component({
  selector: 'app-admin-param-user',
  templateUrl: './admin-param-user.component.html',
  styleUrls: ['./admin-param-user.component.scss']
})
export class AdminParamUserComponent implements OnInit {

  listTable: any = []; //LISTA DE TODOS LOS USUARIOS
  totalRecords: number = 0;
  loading: boolean;
  selectedObj: any;
  blocked:boolean=false;

  constructor(private messageService: MessageService, 
    private confirmationService : ConfirmationService,
    private _formBuilder: FormBuilder,
    public service:ListDocsService,
    private authenticationService: AuthenticationService) { }

  ngOnInit() {
    this.initList();
  }

  initList(){
    this.selectedObj = null;   
    this.loading = true;
    this.getUsuarios();
    this.loading = false;
  }


  getUsuarios(){
    this.listTable = null;
    this.blocked = true;
    this.service.getUsuarioParam()          
          .subscribe(
              data => {   
                this.blocked = true; 
                console.log(data.data.items);
                this.listTable=data.data.items;     
                this.blocked = false;   
              },
              error => {
                this.blocked = false;
                this.messageService.add({severity:'error', summary: 'Error', detail: `${error}. Error al recuperar el flujo. `, life: 5000});
              });
  }

}
