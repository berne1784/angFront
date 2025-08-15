import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ConfirmationService, MessageService } from 'primeng/api';
import { first } from 'rxjs/operators';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { AdminSicService } from '../../../AdministracionSic/services/admin-sic.service';
import { TreeTableModule } from 'primeng/treetable';
import { TreeNode } from 'primeng/api';
import { timer } from 'rxjs';
import { element } from 'protractor';




@Component({
  selector: 'app-admin-atrib',
  templateUrl: './admin-atrib.component.html',
  styleUrls: ['./admin-atrib.component.scss']
})

export class AdminAtribComponent implements OnInit {

  nameTable: string = 'Atributos';
  id: string = "";
  name: string = "";
  description: string = "";
  id_tipo_rol: string = "";
  id_menu_padre: string;
  atr_selected: string = "";

  listTipos: any = []; // LISTA DE TODOS LOS TIPOS ROLES
  listTable: any = []; // LISTA DE TODOS LOS ROLES
  listMenu: any = []; // LISTA DE TODOS LOS MENU
  listSubMenu: any = []; // LISTA DE TODOS LOS MENU
  listMenuAtributo: any = []; // LISTA DE MENUS ASIGNADOS A UN ROL
  listSelectedMenu: TreeNode[] = []; //LISTA DE LOS MENU SELECCIONADOS EN EL PickList
  listEditMenu: any = []; // LISTA DE MENU PARA EDITAR


  listMenuOriginal: TreeNode[] = [];
  atributosNode: TreeNode[] = [];
  listAtributos: any = [];
  selectedItems: TreeNode[] = [];
  deSelectedItems: TreeNode[] = [];
  
  selectedObj: any;
  selectedTipo: any;
  
  selectedState: boolean;
  
  registro : any;
  registroMenuAtributo : any;
  currentUser: any;

  totalRecords: number = 0;
  first: number = 0;
  last: number = 0;

  viewDialog: boolean = false;
  viewDialogMenu: boolean = false;
  hideBtnSave: boolean = false;
  isEdit : boolean;
  tipoEdit: boolean;
  blocked: boolean;
  hideTxtIdAtributo : boolean;
  loading: boolean;
  
  form1: FormGroup;

  constructor(private messageService: MessageService, 
    private confirmationService : ConfirmationService,
    private _formBuilder: FormBuilder,
    public service:AdminSicService,
    private authenticationService: AuthenticationService) { }

  ngOnInit(): void {
    this.id_menu_padre = '';
    this.loading = true;
    this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0];
    this.hideTxtIdAtributo = false;
    this.registro = {};
    this.registroMenuAtributo = {};
    this.initForms();
    this.initList();
  }

  initForms(){
    this.form1 = this._formBuilder.group({
      id: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(6)]],
      name: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(150)]],
      description: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(150)]],
      id_tipo_atributo: ['', [Validators.required]],
    });
  }

  initList(){
    this.selectedObj = null;
    this.listTable = null;
    this.listMenu = null;
    this.listMenuAtributo = null;
    this.listSelectedMenu = [];
    this.listEditMenu = null;
    this.loading = true;

    this.getAtributos();
    this.getListaMenus();
    this.hideTxtIdAtributo = false;
  }

  handleChange(e: any){
    this.getAtributos();
  }

  openNew() {
    this.initForms();
    this.listTipos = [{"id_tipo_atributo":"CARG","nombre":"CARGO"},{"id_tipo_atributo":"USU","nombre":"USUARIO"}];
    this.registro = {};
    this.isEdit = false;
    this.selectedTipo = "";
    this.tipoEdit = this.selectedTipo=='' || this.selectedTipo==null?false:true;
    this.viewDialog = true;  
    this.hideTxtIdAtributo = false;
    //console.log("Tipos: " + JSON.stringify(this.listTipos));
  }

  openEdit(registro : any) {
    
    this.registro = registro;
    this.hideTxtIdAtributo = true;
    this.listTipos = [{"id_tipo_atributo":"CARG","nombre":"CARGO"},{"id_tipo_atributo":"USU","nombre":"USUARIO"}];

    this.form1.get('id').setValue(registro.id_atributo);
    this.selectedTipo = this.listTipos.find(element => element.id_tipo_atributo === registro.id_tipo_atributo);
    this.isEdit = true;
    this.tipoEdit = this.selectedTipo=='' || this.selectedTipo==null?false:true;
    this.form1.get('name').setValue(registro.nombre);
    this.form1.get('description').setValue(registro.descripcion);
    this.viewDialog = true;
  }

  deleteRegistro(registro : any){
    registro.usuario_creacion = this.currentUser.username;
    
    //console.log("Eliminar: ", registro);
    this.confirmationService.confirm({
      message: 'Esta seguro de Eliminar el Atributo?',
      header: 'Confirmación',
      icon: 'pi-unlock',
      accept: () => {
        this.service.deleteAtributo(registro)
        .subscribe(
            data => {           
              this.blocked = false;
              //console.log(data);
              this.viewDialog = false;
              this.messageService.add({severity:'success', summary: 'Ok', detail: data.mensaje, life: 5000}) ;
              this.initList();
            },
            error => {
              this.blocked = false;
              console.log("error: ",error);
              this.viewDialog = false;
            });
      }
    });
  }

  getAtributos(){
    this.blocked = true;
    this.listTable = null;
    this.service.listAtributos()
      .pipe(first())
      .subscribe(
          data => {
              //console.log(data);
              this.listTable = data.data.items;
              this.blocked = false;
              this.loading=false;
          },
          error => {
            this.listTable = [];
            this.blocked = false;
            this.loading=false;
            console.log("ERROOOOOOORRRRRRR: "+error);
          });
  }

  getMenu(){
    this.blocked = true;
    this.listMenu = null;
    this.service.listMenu(this.id_menu_padre)
      .pipe(first())
      .subscribe(
          data => {
              //console.log(data.data);
              this.listMenu = data.data;
              this.blocked = false;
          },
          error => {
            this.listMenu = [];
            this.blocked = false;
            console.log("ERROOOOOOORRRRRRR: "+error);
          });
  }

  getSubMenus(id_menu){
    this.blocked = true;
    this.listSubMenu = [];
    this.listSelectedMenu = [];
    this.service.listMenu(id_menu)
      .pipe(first())
      .subscribe(
          data => {
              //console.log(data.data);
              this.listSubMenu = data.data;
              this.blocked = false;
          },
          error => {
            this.listSubMenu = [];
            this.blocked = false;
            console.log("ERROOOOOOORRRRRRR: "+error);
          });
  }

  getMenuAtributo(id_atributo: string){
    this.blocked = true;
    this.listMenuAtributo = null;
    this.service.listMenuAtributo(id_atributo, this.id_menu_padre)
      .pipe(first())
      .subscribe(
        data => {
          this.listMenuAtributo = data.data;
          for (let menu of this.listMenuAtributo) {
            this.listSelectedMenu.push(menu);
            this.listMenu = this.listMenu.filter(val => val.id_menu != menu.id_menu);
          }
          this.blocked = false;
        },
        error => {
          this.listMenuAtributo = [];
          this.blocked = false;
          console.log("ERROOOOOOORRRR: ", error);
        });
  }

  getSubMenuAtributo(id_atributo: string){
    this.blocked = true;
    this.listMenuAtributo = null;
    this.service.listSubMenuAtributo(id_atributo)
      .pipe(first())
      .subscribe(
        data => {
          this.listMenuAtributo = data.data;
          //console.log(this.listMenuAtributo);
          /*this.listMenuAtributo = this.listMenuAtributo.filter(function(padre){
            padre.children = padre.children.filter(function(hijo){
              hijo.parent = padre;
              return hijo;
            });
            return padre;
          });*/
          this.selectedItems = [];
   
          for(let ind1 in this.listMenuAtributo){
            var hijos = <TreeNode[]>Object.assign([],this.listMenuAtributo[ind1].children); 
            var node = <TreeNode>Object.assign({},this.listMenuAtributo[ind1]);
            node["children"]=hijos;
            this.selectedItems.push(node);
          }
          this.listSelectedMenu = <TreeNode[]>Object.assign([], this.selectedItems);
          for(let ind1 in this.listSelectedMenu){
            for(let ind2 in this.listSelectedMenu[ind1].children){
              this.listSelectedMenu[ind1].children[ind2] = Object.assign({},this.selectedItems[ind1].children[ind2]);
            }
          }
          
          for(let ind in this.selectedItems){ //Para filtrar los que ya fueron seleccionados
            var padre = this.selectedItems[ind];
            //var indice1 = this.atributosNode.indexOf(padre);
            var indice1=-1;
            for(let p in this.atributosNode){
              if(this.atributosNode[p].data === padre.data){
                indice1=Number(p);
                break;
              }
            }
            if(indice1!==-1){
              //Verificar ahora los hijos
              if (padre.children.length!==this.atributosNode[indice1].children.length){
                for(let hijo of padre.children){
                  //var indice2 = this.atributosNode[indice1].children.indexOf(hijo);
                  var indice2=-1;
                  for(let r in this.atributosNode[indice1].children){
                    if(this.atributosNode[indice1].children[r].data === hijo.data){
                      indice2=Number(r);
                      break;
                    }
                  }
                  if(indice2!==-1){
                    this.atributosNode[indice1].children.splice(indice2,1);
                  }
                }
              }else{
                this.atributosNode.splice(indice1,1);
              }
            } 
          }
          this.blocked = false;
        },
        error => {
          this.listMenuAtributo = [];
          this.blocked = false;
          console.log("ERROOOOOOORRRR: ", error);
        });
  }

  getListaMenus(){
    //this.blocked = true;
    this.listAtributos = null;
    this.service.listMenus()
      .pipe(first())
      .subscribe(
          data => {
              this.atributosNode = [];
              this.listAtributos = data.data;
              this.atributosNode = <TreeNode[]>this.listAtributos;

              //this.listMenuOriginal = <TreeNode[]>Object.assign([], this.atributosNode);
              this.listMenuOriginal = [];
              for(let itemPadre of this.atributosNode){
                let menu = {};
                menu["data"]=itemPadre.data;
                menu["label"]=itemPadre.label;
                menu["children"] = [];
                for(let itemHijo of itemPadre.children){
                  let submenu = {};
                  submenu["data"]=itemHijo["data"];
                  submenu["label"]=itemHijo["label"];
                  menu["children"].push(<TreeNode>Object.assign({},submenu));
                }
                this.listMenuOriginal.push(menu);
              }
          
              //this.blocked = false;
          },
          error => {
            this.listAtributos = [];
            //this.blocked = false;
            console.log("ERROOOOOOORRRRRRR: "+error);
          });
  }

  loadMenuAtributo(event){
    const menu = event.value;
    //console.log("Menu sel: " + JSON.stringify(menu));
    //Carga el arbol de menús
    //Carga los menus seleccionados del rol
    this.getMenuAtributo(this.id);
  }

  save() {

    this.form1.get('id').setValue(this.form1.get('id').value.trim());
    this.form1.get('name').setValue(this.form1.get('name').value.trim());
    this.form1.get('description').setValue(this.form1.get('description').value.trim());

    if(this.form1.invalid){
      this.viewDialog=false;
      this.messageService.add({severity:'error', summary: 'Error', detail: 'No se han validado los campos', life: 5000});
      this.viewDialog=true;
    }
    else{
      this.blocked = true;
      this.registro.usuario_creacion = this.currentUser.username;
      this.registro.id_atributo = this.form1.get('id').value;
      this.registro.id_tipo_atributo = this.selectedTipo.id_tipo_atributo;
      this.registro.nombre = this.form1.get('name').value;
      this.registro.descripcion = this.form1.get('description').value;
      this.registro.id_aplicacion = 'SIC';

      //console.log(this.selectedTipo);
      //console.log(this.registro);

      
      if(this.isEdit){
        this.service.editAtributo(this.registro)
        .subscribe(
            data => {           
              this.blocked = false;
              //console.log(data);
              this.viewDialog = false;
              this.messageService.add({severity:'success', summary: 'Ok', detail: data.mensaje, life: 5000});
              this.initList();
            },
            error => {
              this.blocked = false;
              console.log("error: ",error);
              this.viewDialog = false;
            });
        //console.log("Editar: ", this.registro);
        
      }else{
        //console.log("Nuevo: ", this.registro);
        
        this.service.saveAtributo(this.registro)
        .subscribe(
            data => {           
              this.blocked = false;
              //console.log(data);
              this.viewDialog = false;
              this.messageService.add({severity:'success', summary: 'Ok', detail: data.mensaje, life: 5000});
              this.initList();
            },
            error => {
              this.blocked = false;
              this.messageService.add({severity:'error', summary: 'Error', detail: error, life: 5000});
              console.log("error: ",error);
              this.viewDialog = false;
            });
      }
    }
  }

  hideDialog(){
    this.viewDialog=false;
    this.initList();
  }

  public checkError = (controlName: string, errorName: string) => {
    return this.form1.controls[controlName].hasError(errorName);
  }

  addMenu(atributo: any){
    this.listSelectedMenu = [];
    this.listEditMenu = [];
    this.registroMenuAtributo = {};
    this.registroMenuAtributo.id_atributo = atributo.id_atributo;

    this.atributosNode = [];
    for(let itemPadre of this.listMenuOriginal){
      let menu = {};
      menu["data"]=itemPadre.data;
      menu["label"]=itemPadre.label;
      menu["children"] = [];
      for(let itemHijo of itemPadre.children){
        let submenu = {};
        submenu["data"]=itemHijo["data"];
        submenu["label"]=itemHijo["label"];
        menu["children"].push(<TreeNode>Object.assign({},submenu));
      }
      this.atributosNode.push(menu);
    }
    this.getSubMenuAtributo(atributo.id_atributo);
    this.viewDialogMenu = true;
    this.atr_selected = atributo.id_atributo + '-' + atributo.nombre;
    this.id = atributo.id_atributo;
  }

  saveMenu(){

    this.blocked = true;
    this.registroMenuAtributo.usuario_creacion = this.currentUser.username;

    var listSelectsMenus = this.convertTreeToArray(this.listSelectedMenu);
    console.log(this.listMenuAtributo);
    console.log(listSelectsMenus);

    if (JSON.stringify(this.listMenuAtributo) === JSON.stringify(listSelectsMenus)) {
      this.listEditMenu = [];
    } else {
      var parent = null;
      //MENUS A INSERTAR
      //console.log(this.listMenuRol);
      
      for (let seleccionado of listSelectsMenus) {
        //console.log(seleccionado);
        //var i = this.listMenuRol.indexOf(seleccionado);
        var i=-1;
        for(let inde in this.listMenuAtributo){
          if (this.listMenuAtributo[inde].data === seleccionado.data){
            i = Number(inde);
            break;
          }
        }
        console.log("Indice accion1: " + i);
        if (i === -1) {
          var itemDato = 
          seleccionado.accion = 1; // MENUS QUE SE DEBEN INSERTAR EN LA T_ROL_MENU
          seleccionado.children = seleccionado.children.filter(function(x){
            x.accion = 1; // MENUS QUE SE DEBEN INSERTAR EN LA T_ROL_MENU
            return x;
          });
          this.listEditMenu.push(seleccionado);
        }else{
          parent = this.listMenuAtributo[i];
          for (let submenu of seleccionado.children){
            var j=-1;
            for(let inde in parent.children){
              if (parent.children[inde].data === submenu.data){
                j = Number(inde);
                break;
              }
            }
            console.log("Indice subaccion1: " + j);
            if(j!==-1){
              //Si exite no se hace nada
              //parent.children[String(j)].accion = 0;
              //parent.accion = 0;
            }else{ //caso que no exita en los submenus
              submenu.accion = 1;
              parent.children.push(submenu);
              this.listEditMenu.push(parent);
            }
          }
          
        }    
      }
      
      //console.log(this.listMenuRol);

      //MENUS A ELIMINAR
      for (let original of this.listMenuAtributo) {
        //console.log(original);
        //r = listSelectsMenus.indexOf(original);
        var r=-1;
        for(let inde in listSelectsMenus){
          if (listSelectsMenus[inde].data === original.data){
            r = Number(inde);
            break;
          }
        }
        console.log("Indice accion2: " + r);
        if (r === -1) {
          var varcopyOrig = Object.assign({}, original);
          varcopyOrig.children = Object.assign([], original.children);
          varcopyOrig.accion = 2; // MENUS QUE SE DEBEN ELIMINAR DE LA T_ROL_MENU 
          varcopyOrig.children = varcopyOrig.children.filter(function(x){
            x.accion = 2; // MENUS QUE SE DEBEN INSERTAR EN LA T_ROL_MENU
            return x;
          });
          this.listEditMenu.push(varcopyOrig);
        } else {
          parent = listSelectsMenus[r];
          //console.log(parent);
          for (let submenu of original.children){
            var s=-1;
            for(let inde in parent.children){
              if (parent.children[inde].data === submenu.data){
                s = Number(inde);
                break;
              }
            }
            console.log("Indice subaccion2: " + s);
            if(s!==-1){
              //Si no exite no se hace nada
            }else{ //caso que si exita en los submenus
              submenu.accion = 2;
              original.accion = 2;
              original.children.push(submenu);
              this.listEditMenu.push(original);
            }
          }
        }
      }
    }

    listSelectsMenus.forEach(function(elemento, indice) {
      elemento.orden = indice + 1;
    });

    for (let seleccionado of listSelectsMenus) {
      for (let editado of this.listEditMenu) {
        if (seleccionado.data == editado.data) {
          editado.orden = seleccionado.orden;
        }
      }
    }

    this.registroMenuAtributo.menus = this.listEditMenu;

    //console.log(this.registroMenuRol);

    this.service.editMenuRol(this.registroMenuAtributo)
      .subscribe(
        data => {
          this.blocked = false;
          this.viewDialogMenu = false;
          this.messageService.add({severity:'success', summary: 'Ok', detail: data.mensaje, life: 5000});
          this.initList();
        }, 
        error => {
          this.blocked = false;
          console.log("error: ", error);
          this.viewDialog = false;
        }
    );
  }

  hideDialogMenu(){
    this.viewDialogMenu=false;
    this.initList();
  }

  checkMenu(): boolean{
    var err = false;
    this.selectedItems.length == 0 ? err=true : err=false;
    return err;
  }

  nodeSelectSource(event: any) {  
    var nodo = Object.assign({}, event.node);
    //console.log(nodo);
    if (nodo.parent){
      if(!nodo.parent.partialSelected){ //Si esta seleccionado el padre y todos los hijos
        this.selectedItems.push(nodo.parent);
      }else{
        //Verificar que hijos están seleccionados
        var i = this.selectedItems.indexOf(nodo.parent);
        if (i === -1) {
          var padre = Object.assign({}, nodo.parent);
          padre["children"] = [];
          padre["partialSelected"] = false;
          padre.children.push(nodo);
          this.selectedItems.push(padre);
        }else{
          nodo.parent.children.push(nodo);
        }
      }
    }else{
      this.selectedItems.push(nodo);
    }
  }

  nodeSelectDestinity(event: any) {  
    var nodo = Object.assign({}, event.node);
    //console.log(nodo);
    if (nodo.parent){
      if(!nodo.parent.partialSelected){ //Si esta seleccionado el padre y todos los hijos
        this.deSelectedItems.push(nodo.parent);
      }else{
        //Verificar que hijos están seleccionados
        var i = this.deSelectedItems.indexOf(nodo.parent);
        if (i === -1) {
          var padre = Object.assign({}, nodo.parent);
          padre["children"] = [];
          padre["partialSelected"] = false;
          padre.children.push(nodo);
          this.deSelectedItems.push(padre);
        }else{
          nodo.parent.children.push(nodo);
        }
      }
    }else{
      this.deSelectedItems.push(nodo);
    }
  }

  selectAction(){
    //console.log(this.selectedItems);
    this.moveItemsToRightTree();
  }

  moveItemsToRightTree(){
    //console.log(this.listSelectedMenu);
    var sels = false;
    this.selectedItems.length == 0 ? sels=false : sels=true;
    if(sels){
      //this.listSelectedMenu = [];
      var seleccionItems = Object.assign([], this.selectedItems);
      //console.log(seleccionItems);
      for(let item of seleccionItems){
        if(Array.isArray(item)){
          //let itemCopy = <TreeNode[]>Object.assign([], item);
          //this.listSelectedMenu.push(<TreeNode>itemCopy);
        }
        else{
          let item2 = <TreeNode>Object.assign({}, item);
          if(item2["parent"]){
            var i = -1;
            let padre = <TreeNode>Object.assign({}, item2["parent"]);
            //var i = this.listSelectedMenu.indexOf(<TreeNode>padre);
            for(let r in this.listSelectedMenu){
              if (this.listSelectedMenu[r].data === padre.data){
                i = Number(r);
                break;
              }
            }
            if(i===-1){
              padre["children"] = [];
              padre["partialSelected"]= false;
              padre["children"].push(item2);
              this.listSelectedMenu.push(<TreeNode>padre);
            }else{
              //Verificar si el hijo ya existe
              var p = -1;
              for(let s in this.listSelectedMenu){
                if (this.listSelectedMenu[s].data === item2.data){
                  p = Number(s);
                  break;
                }
              }
              if(p===-1){
                this.listSelectedMenu[i].children.push(<TreeNode>item2);
              }
            }
          }
        }
      }
      
      for(let ind in this.selectedItems){ //Para filtrar los que ya fueron seleccionados
        var padre = this.selectedItems[ind];
        //var indice1 = this.atributosNode.indexOf(padre);
        var indice1=-1;
        for(let p in this.atributosNode){
          if(this.atributosNode[p].data === padre.data){
            indice1=Number(p);
            break;
          }
        }
        if(indice1!==-1){
          //Verificar ahora los hijos
          if (padre.children.length!==this.atributosNode[indice1].children.length){
            for(let hijo of padre.children){
              //var indice2 = this.atributosNode[indice1].children.indexOf(hijo);
              var indice2=-1;
              for(let r in this.atributosNode[indice1].children){
                if(this.atributosNode[indice1].children[r].data === hijo.data){
                  indice2=Number(r);
                  break;
                }
              }
              if(indice2!==-1){
                this.atributosNode[indice1].children.splice(indice2,1);
              }
            }
          }else{
            this.atributosNode.splice(indice1,1);
          }
        } 
      }

    }
  }

  moveItemsToLeftTree(){
    var sels = false;
    this.deSelectedItems.length == 0 ? sels=false : sels=true;
    if(sels){
      var deSeleccionItems = Object.assign([], this.deSelectedItems);
      for(let nodoSel of deSeleccionItems){
        //var i = this.listSelectedMenu.indexOf(<TreeNode>nodoSel);
        var i=-1;
        for(let r in this.listSelectedMenu){
          if(this.listSelectedMenu[r].data === nodoSel.data){
            i=Number(r);
            break;
          }
        }
        if(i===-1){ //No encuentra, busca en los hijos
          for(let nodo of this.listSelectedMenu){
            //var j = nodo.children.indexOf(<TreeNode>nodoSel); 
            var j=-1;
            for(let s in nodo.children){
              if(nodo.children[s].data === nodoSel.data){
                j=Number(s);
                break;
              }
            }   
            if(j!==-1){
              nodo.children.splice(j,1);    

              //elimina el padre si ya no tiene hijos
              if (nodo.children.length===0){
                var index = this.listSelectedMenu.indexOf(nodo);
                this.listSelectedMenu.splice(index,1);
              }

              this.selectedItems = <TreeNode[]>Object.assign([], this.listSelectedMenu);
              for(let ind1 in this.selectedItems){
                for(let ind2 in this.selectedItems[ind1].children){
                  this.selectedItems[ind1].children[ind2] = Object.assign({},this.listSelectedMenu[ind1].children[ind2]);
                }
              }
              
              //rehacer el arbol del menu
              this.atributosNode = [];
              for(let itemPadre of this.listMenuOriginal){
                let menu = {};
                menu["data"]=itemPadre.data;
                menu["label"]=itemPadre.label;
                menu["children"] = [];
                for(let itemHijo of itemPadre.children){
                  let submenu = {};
                  submenu["data"]=itemHijo["data"];
                  submenu["label"]=itemHijo["label"];
                  menu["children"].push(<TreeNode>Object.assign({},submenu));
                }
                this.atributosNode.push(menu);
              }
              

              
              //filtrar los elementos ya selecciomados
              for(let ind in this.selectedItems){ //Para filtrar los que ya fueron seleccionados
                var padre = this.selectedItems[ind];
                //var indice1 = this.atributosNode.indexOf(padre);
                var indice1=-1;
                for(let p in this.atributosNode){
                  if(this.atributosNode[p].data === padre.data){
                    indice1=Number(p);
                    break;
                  }
                }
                if(indice1!==-1){
                  //Verificar ahora los hijos
                  if (padre.children.length!==this.atributosNode[indice1].children.length){
                    for(let hijo of padre.children){
                      //var indice2 = this.atributosNode[indice1].children.indexOf(hijo);
                      var indice2=-1;
                      for(let r in this.atributosNode[indice1].children){
                        if(this.atributosNode[indice1].children[r].data === hijo.data){
                          indice2=Number(r);
                          break;
                        }
                      }
                      if(indice2!==-1){
                        this.atributosNode[indice1].children.splice(indice2,1);
                      }
                    }
                  }else{
                    this.atributosNode.splice(indice1,1);
                  }
                  
                } 
              }


            }
          }
        }
      }
      this.deSelectedItems = [];
    }
    //console.log(this.listMenuRol);
  }

  deSelectAction(){
    //this.selectedItems = [];
    this.moveItemsToLeftTree();
    
  }

  convertTreeToArray(arraySource: TreeNode[]) {
    var array: any[]=[];
    var arrTemp = Object.assign([], arraySource);
    for(let node of arrTemp){
        var arrayChild = [];
        if(node.children === null) {
            //
        } else {
            for(let nodeChild of node.children) {
              var child = {};
              child["data"] = nodeChild.data;
              child["label"] = nodeChild.label;
              child["orden"] = 0;
              arrayChild.push(child);
            }
        }
        var padre = {};
        padre["data"] = node.data;
        padre["label"] = node.label;
        padre["orden"] = 0;
        padre["children"] = arrayChild;
        padre["accion"] = 0;
        array.push(padre);
    }
    return array;
  }

  validarAccion(atributo): any{
    let resultado = false;
    this.validarReferenciasAtributo(atributo.id_atributo).then(resp => {
        //console.log("respuesta",resp);
        switch(resp){
          case "0": //
            break;
          case "1": //Procesamiento normal
            this.deleteRegistro(atributo);
            return true;
        }
    });
    return resultado;
  }
  validarReferenciasAtributo(id_atributo){
    return this.service.getReferencesAtributo(id_atributo).toPromise().then( data => {
        //console.log(data);
              var atribData = data.data;
              if(atribData){
                //console.log(userData);
                let banner = "<div><table>";
                banner = banner + "<tr><th>Tipo</th><th>Id Referencia</th><th>Referencia</th></tr>";
                for (let ref of atribData){
                  banner = banner + "<tr>";
                  banner = banner + "<td>" + ref["tipo_referencia"] + "</td>";
                  banner = banner + "<td>" + ref["id_referencia"] + "</td>";
                  banner = banner + "<td>" + ref["referencia"] + "</td>";
                  banner = banner + "</tr>";
                }
                banner = banner + "</table></div>";
                //console.log(banner);
                this.messageService.add({ severity: 'error', summary: 'Verificación de Atributo: ' + id_atributo, detail: 'No se puede eliminar - Atributo tiene referencias: ' + banner , life: 7000 });
                return "0";
              }else{ //Atributo no tiene referencias
                //this.messageService.add({ severity: 'error', summary: 'Verificación de Atributo: ' + id_atributo, detail: 'Atributo no existe.', life: 5000 });
                return "1";
              }
            },
            error => {
              console.log('error getReferencesAtributo', error);
              return "-1";
            });
    
  }

  onChangeEvent(event: any){
    let id_atributo = this.form1.get('id').value.trim().toUpperCase();
    console.log(id_atributo);
    if(id_atributo.length>=3){
      if(!this.isEdit){
        this.validarAtributoSIC(id_atributo);
      }
    }
  }

  validarAtributoSIC(id_atributo):any{
    this.service.getAtributoSIC(id_atributo)
          .pipe(first())
          .subscribe(
            data => {
              var atribData = data.data;
              if(atribData){
                console.log(atribData);
                    this.messageService.add({ severity: 'error', summary: 'Validación de Atributo: ' + id_atributo, detail: 'Atributo ya existe en el SIC.', life: 5000 });
                    let nombre = atribData["nombre"] + '';
                    this.form1.get('name').setValue(nombre.toUpperCase());
                    this.viewDialog = false;
                    this.blocked = false;
                    return false;
              }else{ //Usuario no existe en el SIC
                this.blocked = false;
                return true;
              }
            },
            error => {
              this.blocked = false;
              console.log('error getAtributoSIC', error);
              return false;
            });

  }


}
