import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Params } from '@angular/router';
import { ListDocsService } from '../../../../servicios/list-docs.service';
import { ViewSDKClient } from '../../../../servicios/sdk-adobe.service';
import Swal from 'sweetalert2';
import { first } from 'rxjs/operators';
import { AuthenticationService } from 'src/app/_services/authentication.service';

@Component({
  selector: 'app-visor-doc',
  templateUrl: './visor-doc.component.html',
  styleUrls: ['./visor-doc.component.scss']
})
export class VisorDocComponent implements OnInit {

  document:any;
  documents: any[];
  hasEdition: boolean;
  profile:any;
  currentUser: any;
  loading : boolean;

  constructor(private rutaActiva: ActivatedRoute,
              private docService: ListDocsService,
              private viewSDKClient:ViewSDKClient,
              private authenticationService: AuthenticationService) { 
  }

  async ngOnInit(): Promise<void> 
  {
    this.document = JSON.parse(this.rutaActiva.snapshot.params.Document);
    this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0];
    this.profile = {
      userProfile: {
        name: this.currentUser.username,
        email: this.currentUser.username+'@crea.fin.ec'
      }
    };
    
    await this.listarDocumentosSeguimiento(this.currentUser.username);
    
    console.log("prueba1",this.documents[0].documento);

    console.log("prueba2",this.document);

    var AuxDocument = this.documents.filter(x=> x.documento.id_documento == this.document.id_documento);

    console.log("ruta",AuxDocument[0]);
    this.viewDocument(AuxDocument[0], '');
  }

  

  async listarDocumentosSeguimiento(username : string){
    this.documents = null;
    await this.docService.listarDocumentosSeguimiento(username)
      .then(
        data => {
          console.log(data);
          this.documents = data.data;
          console.log("LLega",this.documents);
          this.loading=false;
        },
        error => {
          this.loading=false;
          console.log("ERROOOORRRRR listUltimaVersionDocumento: ", error);
        });
  }

  viewDocument(document : any,tipo)
  {
    tipo=='FULL_SCREEN';
    document=document.documento;
    console.log("documento",document.documento);
    var nameFile = "";
    var filename = "";
    var path = "";
    var listaAprobados:any[] = this.documents.filter(e=> (e.documento.num_documento == document.num_documento && e.estado == 'APR'));
    if(this.hasEdition){
      nameFile = document.filename;
      filename = document.filename;
      path = document.path;
    }
    else if(listaAprobados.length>0)
    {
      document = this.documents.find(e=>((e.documento.num_documento = document.num_documento) && (e.estado == 'APR') && (e.nivel == listaAprobados.length)));
      console.log(document);
      if(document.documento!=undefined)
      {
        if(document.documento.filename_edited!="")
        {
          nameFile = document.documento.filename_edited;
          filename = document.documento.filename_edited;
          path = document.documento.path;
          console.log(filename);
        }
        else  if(document.documento.filename_signed!="")
        {
          nameFile = document.documento.filename_signed;
          filename = document.documento.filename_signed;
          path = document.documento.path;
          console.log(filename);
        }
        else
        {
          nameFile = document.documento.filename;
          filename = document.documento.filename;
          path = document.documento.path;
          console.log(filename);
        }        
      }
      else 
      {
        nameFile = document.filename;
        filename = document.filename;
        path = document.path;
      }      
    }
    else
    {
      if(document.documento!=undefined)
      {
        if(document.documento.filename_edited!='')
        {
          nameFile = document.documento.filename_edited;
          filename = document.documento.filename_edited;
          path = document.documento.path;
        }
        else  if(document.documento.filename_signed!='')
        {
          nameFile = document.documento.filename_signed;
          filename = document.documento.filename_signed;
          path = document.documento.path;
        }
        else
        {
          nameFile = document.filename;
          filename = document.filename;
          path = document.path;
        }
      }
      else
      {
        nameFile = document.filename;
        filename = document.filename;
        path = document.path;
      }

    }

    var extension = filename.substring(filename.lastIndexOf('.'),filename.length);
    var posicion = filename.lastIndexOf('/');
    var nombre = filename.substring( posicion + "/".length , filename.length ); 
    if (extension === '.pdf') 
    {
      var fileURL = null;
      this.docService.descargarDocumento(`${path}${nameFile}`)
      .pipe(first())
      .subscribe(
          data => {
              var file = new File([data],filename, {type: 'application/pdf'});
              fileURL = URL.createObjectURL(file);

              if(this.viewSDKClient.fileDownload!=undefined && (this.viewSDKClient.fileDownload.name == filename)){
                this.showPdf("pdf-div2", this.viewSDKClient.fileDownload,tipo)
                console.log("EXISTEN CAMBIOS");
                //console.log(this.viewSDKClient.fileDownload.name);
                //console.log(document.filename);
              }else{
                console.log("NO EXISTEN CAMBIOS");
                this.showPdf("pdf-div2", file,tipo)
              } 
              //this.pdfSrc = fileURL;
              if(tipo=='FULL_SCREEN'){
               
              }             
            },
          error => {
              console.log("ERROOOOOOORRRRRRR: "+error);
              Swal.fire({
                  icon: 'warning',
                  //title: 'Oops...',
                  text: (`No se encontró el archivo ${filename}`),
                  timer: 4000
              });
          });
    } 
    else 
    {
      Swal.fire({
        icon: 'info',
        html: `No es posible visualizar <b>${nombre}</b>.¿Desea descargar el archivo?`,
        showCancelButton: true,
        confirmButtonText: `Descargar`,
        cancelButtonText: `Cerrar`
      }).then((result) => {
        if (result.isConfirmed) {
            this.descargarArchivo(path, filename); //DESCARGA ARCHIVO
        }
      });
    }
  }

    //METODO QUE OBTIENE EL ARCHIVO PARA LA DESCARGA
    descargarArchivo(path : string, filename : string) {
      console.log(`${path}${filename}`);
      this.docService.descargarDocumento(`${path}${filename}`)
      .pipe(first())
      .subscribe(
          data => {
              //console.log("ARCHIVO GENERADO CORRECTAMENTE");    
              var file = new Blob([data], {type: 'application/*'});
              var fileURL = URL.createObjectURL(file);
              var anchor = document.createElement("a");                   
              anchor.download = filename;
              anchor.href = fileURL;
              anchor.click();
          },
          error => {
              console.log("ERROOOOOOORRRRRRR: "+error);
              Swal.fire({
                  icon: 'warning',
                  //title: 'Oops...',
                  text: (`No se encontró el archivo ${filename}`),
                  timer: 4000
              });
  
          });
    }

    async showPdf(div, file, tipo){    
      this.viewSDKClient.ready().then(() => {
        if (this.isValidPDF(file)) {
            const fileName = file.name;
            //console.log(fileName);
            const reader = new FileReader();
            reader.onloadend = e => {
                const filePromise = Promise.resolve(e.target.result);
                tipo='FULL_SCREEN';
                
                if(tipo=='FULL_SCREEN'){
                  console.log("archivo",filePromise);
                  this.viewSDKClient.previewFileUsingFilePromise(div,{}, filePromise, fileName, this.profile,false).then(e=>{console.log(e);}); 
                }
                else
                {                
                  this.viewSDKClient.previewFileUsingFilePromise(null,{embedMode: "LIGHT_BOX", showDownloadPDF: false}, filePromise, fileName, this.profile, false).then(e=>{console.log(e);}); 
                }                       
            };
            reader.readAsArrayBuffer(file);
        }
      });    
    }

    isValidPDF(file: File) {
      if (file.type === 'application/pdf') {
          return true;
      }
      if (file.type === '' && file.name) {
          const fileName = file.name;
          const lastDotIndex = fileName.lastIndexOf('.');
          if (lastDotIndex === -1 || fileName.substr(lastDotIndex).toUpperCase() !== 'PDF') {
              return false;
          }
          return true;
      }
      return false;
    }
}


