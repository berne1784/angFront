import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Router } from '@angular/router';
import { fuseAnimations } from 'src/@fuse/animations';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { ListDocsService } from '../../../servicios/list-docs.service';

@Component({
  selector: 'app-sel-type',
  templateUrl: './sel-type.component.html',
  styleUrls: ['./sel-type.component.scss'],
  animations   : fuseAnimations,
 //encapsulation: ViewEncapsulation.None

})
export class SelTypeComponent implements OnInit {
  padre: any;
  currentUser: any;

  constructor(private router: Router,private docService: ListDocsService,private authenticationService: AuthenticationService,) { }

  ngOnInit(): void {
    this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0];
    this.comprobarPermisosDocumentos();
  }

  cambio(e){
    if (e.id == 'ND'){
      this.router.navigate(['boards/36/add/record-component']);
    }else if (e.id == 'NV'){
      this.router.navigate(['boards/36/add/document-component']);
    }else if (e.id == 'BACK'){
      this.router.navigate(['boards/36/add/list-files-component']);
    }
  }

  async comprobarPermisosDocumentos(){
    await this.docService.getPermisosDocumentos(this.currentUser.username).then(resp=>{
      console.log('resp' + resp);
      var permisos = resp.data.items[0];
      console.log('PERMISOS' + resp);
      if(permisos.codigo==1){
        this.padre = [{
          icon: "add_box",
          id: "ND",
          idPadre: "0",
          image: "",
          name: "Registro",
          orden: "1",
          uri:0
        },
        {
          icon: "arrow_back",
          id: "BACK",
          idPadre: "0",
          image: "",
          name: "REGRESAR",
          orden: "2",
          uri:0
        }];
      }else if(permisos.codigo==2){
        this.padre = [
        {
          icon: "edit",
          id: "NV",
          idPadre: "0",
          image: "",
          name: "Documento",
          orden: "2",
          uri:0
        },
        {
          icon: "arrow_back",
          id: "BACK",
          idPadre: "0",
          image: "",
          name: "REGRESAR",
          orden: "2",
          uri:0
        }];
      }else if(permisos.codigo==3){
        this.padre = [{
          icon: "add_box",
          id: "ND",
          idPadre: "0",
          image: "",
          name: "Registro",
          orden: "1",
          uri:0
        },
        {
          icon: "edit",
          id: "NV",
          idPadre: "0",
          image: "",
          name: "Documento",
          orden: "2",
          uri:0
        },
        {
          icon: "arrow_back",
          id: "BACK",
          idPadre: "0",
          image: "",
          name: "REGRESAR",
          orden: "  ",
          uri:0
        }];
      }else if(permisos.codigo==4){
        this.padre = [{
          icon: "add_box",
          id: "ND",
          idPadre: "0",
          image: "",
          name: "Registro",
          orden: "1",
          uri:0
        },
        {
          icon: "edit",
          id: "NV",
          idPadre: "0",
          image: "",
          name: "Documento",
          orden: "2",
          uri:0
        },
        {
          icon: "arrow_back",
          id: "BACK",
          idPadre: "0",
          image: "",
          name: "REGRESAR",
          orden: "3",
          uri:0
        }];
      }
      else {
        this.padre = [{
          icon: "add_box",
          id: "ND",
          idPadre: "0",
          image: "",
          name: "Registro",
          orden: "1",
          uri:0
        },
        {
          icon: "arrow_back",
          id: "BACK",
          idPadre: "0",
          image: "",
          name: "REGRESAR",
          orden: "2",
          uri:0
        }];
      }

    }).catch(error=>{
      this.padre = [{
        icon: "add_box",
        id: "ND",
        idPadre: "0",
        image: "",
        name: "Registro",
        orden: "1",
        uri:0
      },
      {
        icon: "arrow_back",
        id: "BACK",
        idPadre: "0",
        image: "",
        name: "REGRESAR",
        orden: "2",
        uri:0
      }];
    });
  }

}
