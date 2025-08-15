import { Component, OnInit } from '@angular/core';
import { CreditoServicesService } from '../../services/credito-services.service';
import { MessageService } from 'primeng/api';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-previo',
  templateUrl: './previo.component.html',
  styleUrls: ['./previo.component.scss']
})


export class PrevioComponent implements OnInit {

  public files: any[] = [];
  
  lines = []; //for headings
  linesR = []; // for rows
  listTable: any[]=[];

  totalRecords: number = 0;
  loading: boolean;
  selectedObj: any;
  currentUser: any;
  disableBtnSave: boolean = false;

  constructor(
    private service: CreditoServicesService,
    private messageService: MessageService,
    private authenticationService: AuthenticationService,

  ) { }

  ngOnInit(): void {
    this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0];
    this.files=this.service.listFiles;
    this.loadCSVData(this.files);

  }

  isValidCSVFile(file: any) {
    return file.name.endsWith('.csv');
  }

  loadCSVData(files: any[]){
    if(files && files.length > 0) {
      let file : File = files[0]; 
        console.log(file.name);
        console.log(file.size);
        console.log(file.type);
        this.loading = true;
        //File reader method
        let reader: FileReader = new FileReader();
        reader.readAsText(file);
        reader.onload = (e) => {
         let csv: any = reader.result;
         let allTextLines = [];
         allTextLines = csv.split(/\r|\n|\r/);
        
         //console.log("data1",allTextLines);

         
        //Table Headings
         let headers = allTextLines[0].split(',');
         
         //console.log("headers",headers);
        
         // Table Rows
         let arrl = allTextLines.length;
         let row = [];
         for(let i = 1; i < arrl; i++){
          if (allTextLines[i]!=""){
            row=allTextLines[i].split(',');
            //Transforma a json
            let item = row.reduce((row,value,key) => {row[headers[key]]= value.toString(); return row;},{});
            item['status'] = 'N';
            this.listTable.push(item);
          }
         }

         console.log("data",this.listTable);

         this.totalRecords = this.listTable.length;
         this.loading = false;
     }
   }
  }

  guardarCreditos(){
    //console.log(this.listTable);

    // Convert (js array) to (json object)
    //console.log(JSON.parse(JSON.stringify(this.listTable)));

    //Validación numero de minutos al mes
    this.service.saveCreditOperation(this.listTable,this.currentUser.username)
    .subscribe(
      data => {
        //console.log(data);
        this.messageService.add({ severity: 'success', summary: 'Ok', detail: data.mensaje, life: 5000 });
        this.disableBtnSave = true;
        Swal.fire({
          icon: 'success',
          title: 'BUEN TRABAJO',
          text: 'Información guardada correctamente..',
          timer: 4000,
          onOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer)
            toast.addEventListener('mouseleave', Swal.resumeTimer)
            var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
            zippi.play();
          }
        });
      },
      error => {
        console.log("error: ", error);
        Swal.fire({
          title: 'Error',
          text: 'Ha ocurrido un error al almacenar: ',
          position: 'bottom-end',
          showConfirmButton: false,
          timer: 2000,
          timerProgressBar: true,
          onOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer)
            toast.addEventListener('mouseleave', Swal.resumeTimer)
            var zippi = new Audio('http://static.woopra.com/sounds/notification.mp3')
            zippi.play();
          }
        })
      });
  }
}
