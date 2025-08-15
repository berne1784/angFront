import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AnyARecord } from 'dns';
import { ConfirmationService, MessageService } from 'primeng/api';
import { first } from 'rxjs/operators';
import { ListDocsService } from '../../servicios/list-docs.service';

@Component({
  selector: 'app-admin-pro-doc',
  templateUrl: './admin-pro-doc.component.html',
  styleUrls: ['./admin-pro-doc.component.scss'],
  providers: [MessageService,ConfirmationService]
})
export class AdminProDocComponent implements OnInit {
  nameTable: string = 'Procesos - Tipo Documento - Documentos Especificos'
  listTable: any = [];
  totalRecords: number = 0;
  selectedObj: any;
  selectedTipDoc: any;
  selectedDocEsp: any;
  first: number = 0;
  last: number = 0;
  viewDialog: boolean = false;
  viewDialogEdt: boolean = false;
  hideBtnSave: boolean = false;
  name: string = "";
  registro : any;
  isEdit : boolean;
  form1: FormGroup;
  blocked: boolean;

  list1: any[];
  list2: any[];
  list3: any[];
  map : any[][];
  mapDoc : any[][];

  listProcesos: any[]; 
  listTipoDoc: any[];
  listProcesosTmp: any[]; 
  listTipoDocTmp: any[];
  listDocEspTmp: any[];
  listDocEsp: any[];
  

  constructor(private messageService: MessageService, 
    private confirmationService : ConfirmationService,
    private _formBuilder: FormBuilder,
    public service:ListDocsService
    ) { }

  ngOnInit(): void {
    this.registro = {};
    this.initForms();
    this.listarTipDoc();
    this.listarDocEsp();
    this.initList();
    //this.list1 = [{id: 1, name : 'INFORMES'},{id: 2, name :  'ACTAS'},{id: 3, name :  'CONFIDENCIALES'}];
    this.map = [];
    this.mapDoc = [];
    this.listDocEsp = [];
    this.listTipoDoc = [];
    //this.listProcesos = [{id: 'TEC', name : 'TECNOLOGIA'}];
    //this.listTipoDoc = [{id: 1, name : 'ACTAS'},{id: 2, name : 'INFORMES'},{id: 3, name : 'FORMATOS'},{id: 4, name : 'REGISTROS'},{id: 5, name : 'PROCESOS'},{id: 6, name : 'OTROS'}];
    //console.log('INIT');
    
  }

  initForms(){
    this.form1 = this._formBuilder.group({
      name: ['', Validators.required],
    });
  }

  initList(){
    //this.selectedObj = null;
    //this.getDocEspecificos();
    //this.listarDocEsp();
    //this.listDocEsp = [{id: 1, name : 'COMITE DE CALIDAD'},{id: 2, name : 'COMITE DE TECNOLOGIA'},{id: 3, name : 'GERENCIALES'}];
  }

  loadTable(event) {
    console.log('este es el evento:', event)
  }

  openNew(registro : any) {
    this.selectedObj = null;
    this.selectedDocEsp = null;
    this.isEdit = false;
    this.viewDialog = true;
    this.registro = {};
    this.list2 = [];
    this.list3 = [];
    this.listarProcesos('etene');
    this.listDocEsp = Array.from(new Set(this.listDocEspTmp));
    this.listTipoDoc = Array.from(new Set(this.listTipoDocTmp));

  }

  openEdit() {  
    this.isEdit = true;
    this.selectedObj = null;
    this.selectedDocEsp = null;
    this.viewDialog = true;
    this.listarProcesos('etene');
    this.listDocEsp = Array.from(new Set(this.listDocEspTmp));
    this.listTipoDoc = Array.from(new Set(this.listTipoDocTmp));
    this.list2 = [];
    this.list3 = [];
    //this.listarTipDoc();
    //this.initList();
    this.service.listProTipDocEsp('%','%','%')
    .pipe(first())
    .subscribe(
      data => {  
        var lista  = [];
        lista =  data.data.items;    
        //console.log(lista);   
         //LLENA EL COMBO CON LOS PROCESOS 
        var ProcArray = [];
        var proceso = [];
        lista.forEach((element, index) => {
          //console.log(element);
          if(this.isEdit){
            proceso = this.listProcesosTmp.filter(f => element.id_proceso === f.id);
          }else{
            if(this.listProcesos.some(e => {
              console.log(e);
              return e.id === element.id_proceso
            })){
              this.listProcesos.slice(index);
            } 
          }

          if(!ProcArray.some(e => e.id === proceso[0].id)){
            ProcArray.push({id: proceso[0].id, name: proceso[0].name}); 
          }                     
        });
        this.listProcesos = Array.from(new Set(ProcArray));
        //console.log(this.listProcesos);    
      },
      error => {
        console.log("error MAO: " + error);
      });
  }

  deleteRegistro(registro : any){
    this.confirmationService.confirm({
      message: 'Esta seguro de Eliminar el Documento Especifico?',
      header: 'Confirmación',
      icon: 'pi pi-exclamation',
      accept: () => {
        this.service.deleteDocEsp(registro)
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
    console.log(this.map);
    console.log(this.mapDoc);
    if(this.selectedObj==null){
      this.messageService.add({severity:'success', summary: 'Error', detail: 'SELECCIONE EL PROCESO', life: 5000}) ;
      return;
    }
    if ( (this.map[this.selectedObj.id]['items'] == undefined) || (this.map[this.selectedObj.id]['items'].length == 0) ){
      this.messageService.add({severity:'success', summary: 'Error', detail: 'NO HAY DATOS PARA GUARDAR', life: 5000}) ;
      return;
    }
    var response = [];
    this.map[this.selectedObj.id]['items'].forEach(d => {
      if(this.mapDoc[Number(d.id)]==undefined){
        this.mapDoc[Number(d.id)] = [];
      }
      if (this.mapDoc[Number(d.id)].length>0){
        this.mapDoc[Number(d.id)].forEach(item => {
          //console.log(item);
          response.push({id_proceso : this.selectedObj.id, id_tipodocumento : Number(d.id), id_doc_especifico : Number(item.id)});
        });
      }else{
        response.push({id_proceso : this.selectedObj.id, id_tipodocumento : Number(d.id), id_doc_especifico : null});
      }
      
    });
    console.log(response);
 
    this.blocked = true;

    if(this.isEdit){
      this.service.deleteProTipDocEsp({detalle : response})
      .subscribe(
          data => {           
            this.list2 = [];
            this.list3 = []; 
            console.log("DELETE: ",data);
            //this.viewDialog = false;
            //this.messageService.add({severity:'success', summary: 'Ok', detail: data.mensaje, life: 5000}) ;
            this.saveResponse(response);
          },
          error => {
            this.blocked = false;
            console.log("error mao: ",error);
            this.viewDialog = false;
          });
    }else{
      this.saveResponse(response);
    }
  }

  saveResponse(response : any){
    this.service.saveProTipDocEsp({detalle : response})
    .subscribe(
        data => {           
          this.blocked = false; 
          console.log("SAVE: ",data);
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

  listarProcesos(user: string){
    this.listProcesosTmp = null;
    var list = [];
    this.service.getProcesos(user)
      .pipe(first())
      .subscribe(
        data => {      
          if(this.isEdit){
            this.listProcesosTmp = data.data;         
          } else{
            this.listProcesos = data.data; 
          }
        },
        error => {
          console.log("error MAO: " + error);
        });
  }
  

  listarTipDoc(){
    var lista  = [];
    this.listTipoDocTmp = [];
    this.service.listTypeDoc('%')
      .pipe(first())
      .subscribe(
        data => {  
          lista=  data.data.items;       
          lista.forEach(r => {
            this.listTipoDocTmp.push({id : Number(r.id), name : r.nombre});
          }); 

          console.log("1: ",this.listTipoDocTmp);       
        },
        error => {
          console.log("error: " + error);
        });
  }

  listarDocEsp(){
    var lista  = [];
    this.listDocEspTmp = [];
    this.service.listDocEsp()
      .pipe(first())
      .subscribe(
        data => {  
          lista=  data.data.items;          
          lista.forEach(r => {
            this.listDocEspTmp.push({id : Number(r.id), name : r.nombre});

          });       
        },
        error => {
          console.log("error: " + error);
        });
  }


  validateFields() {
    return false;
  }

  hideDialog(){
    this.viewDialog=false;   
    this.initList();
  }

  onChangeProceso(event : any){
    this.map = [];
    this.mapDoc = [];
    this.map[this.selectedObj.id] = [];
    this.listTipoDoc = Array.from(new Set(this.listTipoDocTmp));
    this.selectedDocEsp = null;
    this.list2 = [];
    this.list3 = [];
    if(this.isEdit){
      console.log(this.selectedObj.id);
      this.service.listProTipDocEsp(this.selectedObj.id,'%','%')
      .pipe(first())
      .subscribe(
        data => {  
          var lista  = [];
          lista =  data.data.items;       
          console.log(this.listTipoDoc);
          console.log(lista);
          var TipoDocArray = [];
          var DocEspArray = [];
          var tipodoc = [];
          var docesp = [];
          lista.forEach(element => {
            tipodoc = this.listTipoDoc.filter(f => {
              console.log(Number(element.id_tipodocumento)+' = '+ Number(f.id));
              console.log(Number(element.id_tipodocumento) === Number(f.id));
              return Number(element.id_tipodocumento) === Number(f.id)
            });
            //console.log(tipodoc[0]);
            if(!(tipodoc[0] == undefined)){
              if(!TipoDocArray.some(e => Number(e.id) === Number(tipodoc[0].id))){
                console.log('aqui1');
                TipoDocArray.push({id:  Number(tipodoc[0].id), name: tipodoc[0].name}); 
              }else{
                console.log('aqui2');
              }     
            }
            

          });
          lista.forEach(element => {
            docesp = this.listDocEspTmp.filter(f => {
              //console.log(f);
              return Number(element.id_doc_especifico) === Number(f.id)
            });
            //console.log(docesp);
            if(!(docesp[0] == undefined)){
              if (this.mapDoc[Number(element.id_tipodocumento)]== undefined){
                this.mapDoc[Number(element.id_tipodocumento)] = [];
              }  
              if (!this.mapDoc[Number(element.id_tipodocumento)].find(o => (o.id === Number(docesp[0].id)) && (o.name === docesp[0].name))){
                this.mapDoc[Number(element.id_tipodocumento)].push({id: Number(docesp[0].id), name: docesp[0].name});
              }else{
                //console.log("NO PUSH");
              }
            }

          });     
          this.list2 = Array.from(new Set(TipoDocArray));
          this.list2.forEach((item, index) => {
            this.listTipoDoc.forEach((item1, index1) => {
              if(item.id === item1.id){
                this.listTipoDoc.splice(index1,1);
              }
            });
          }); 
          this.map[this.selectedObj.id]['items'] = this.list2;

          console.log(this.map);
          console.log(this.mapDoc);
          console.log(this.list2);
        },
        error => {
          console.log("error MAO: " + error);
        });
    }


  }

  onChangeTipo(event : any){
    //this.listarDocEsp();
    this.listDocEsp = Array.from(new Set(this.listDocEspTmp));

    if(this.isEdit){
      this.service.listProTipDocEsp(this.selectedObj.id,this.selectedTipDoc.id,'%')
      .pipe(first())
      .subscribe(
        data => {  
          var lista  = [];
          lista =  data.data.items;      
          var TipoDocEspArray = [];
          var tipodocesp = [];
          lista.forEach(element => {           
            tipodocesp = this.listDocEsp.filter(f =>  Number(element.id_doc_especifico) === Number(f.id));
            console.log(tipodocesp[0]);
            if (!(tipodocesp[0]==undefined)){
              if(!TipoDocEspArray.some(e => e.id === Number(tipodocesp[0].id))){
                TipoDocEspArray.push({id: Number(tipodocesp[0].id), name: tipodocesp[0].name}); 
              }     
            }                
          });
          this.list3 = Array.from(new Set(TipoDocEspArray));

          this.list3.forEach((item, index) => {
            this.listDocEsp.forEach((item1, index1) => {
              if(item.id === item1.id){
                this.listDocEsp.splice(index1,1);
              }
            });
          }); 
          //console.log(this.mapDoc);
        },
        error => {
          console.log("error MAO: " + error);
          this.list3 = [];
          this.mapDoc[this.selectedTipDoc.id] = [];
        });
    }else{
      if (this.mapDoc[Number(this.selectedTipDoc.id)]== undefined){
        this.mapDoc[Number(this.selectedTipDoc.id)] = [];
      }
      if(this.mapDoc[Number(this.selectedTipDoc.id)].length>0){
        this.list3 = Array.from(new Set(this.mapDoc[this.selectedTipDoc.id]));
      }else{
        this.list3 = [];
      }

      console.log(this.listDocEsp);
      this.list3.forEach((item, index) => {
        console.log(item);
        this.listDocEsp.forEach((item1, index1) => {
          console.log(item1);
          if(Number(item.id) === Number(item1.id)){
            console.log('aqui');
            this.listDocEsp.splice(index1,1);
          }
        });
      }); 
    }

    
  }

  onMoveToTarget(event : any){
    if(this.selectedObj==undefined){
      this.messageService.add({severity:'success', summary: 'Error', detail: 'SELECCIONE EL PROCESO', life: 5000}) ;
      this.list2 = [];
      //this.initList();
      return;
    }

    this.map[this.selectedObj.id]['items'] = this.list2;
  }

  //TIPO DOCUMENTO => DOCUMENTO ESPECIFICO
  onMoveToTarget2(event : any){
    console.log(event[0]);
    if(this.selectedTipDoc==undefined){
      this.messageService.add({severity:'success', summary: 'Error', detail: 'SELECCIONE EL TIPO DE DOCUMENTO', life: 5000}) ;
      this.list3 = [];
      this.initList();
      return;
    }

    if (this.mapDoc[this.selectedTipDoc.id]==undefined){
      this.mapDoc[this.selectedTipDoc.id] = [];
    }

    if (!this.mapDoc[this.selectedTipDoc.id].find(o => (o.id === event[0].id) && (o.name === event[0].name))){
      //console.log("PUSH");
      this.mapDoc[this.selectedTipDoc.id].push(event[0]);
      
    }else{
      //console.log("NO PUSH");
      this.list3 = Array.from(new Set(this.mapDoc[this.selectedTipDoc.id]));
    }
  }

  onMoveAllToTarget2(event : any){
    this.mapDoc[this.selectedTipDoc.id] = Array.from(new Set(event.items));
    this.list3 = Array.from(new Set(this.mapDoc[this.selectedTipDoc.id]));
    //console.log("1: ",event);
  }

}
