import { Component, OnInit } from '@angular/core';
import { HoursServicesService } from '../../services/hours-services.service';
import { ConfirmationService, MessageService } from 'primeng/api';
import { AuthenticationService } from 'src/app/_services/authentication.service';

@Component({
  selector: 'app-preview-hours',
  templateUrl: './preview-hours.component.html',
  styleUrls: ['./preview-hours.component.scss']
})
export class PreviewHoursComponent implements OnInit {

  public files: any[] = [];
  
  //array varibales to store csv data
  lines = []; //for headings
  linesR = []; // for rows
  listTable: any[]=[];

  totalRecords: number = 0;
  loading: boolean;
  selectedObj: any;
  currentUser: any;
  disableBtnSave: boolean = false;

  constructor(
    private service: HoursServicesService,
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

  guardarHorasEmpleados(){
    //console.log(this.listTable);

    // Convert (js array) to (json object)
    //console.log(JSON.parse(JSON.stringify(this.listTable)));

    //Validación numero de minutos al mes
    this.service.saveHoursEmployee(this.listTable,this.currentUser.username)
    .subscribe(
      data => {
        //console.log(data);
        this.listTable = data.data.items;
        this.messageService.add({ severity: 'success', summary: 'Ok', detail: data.mensaje, life: 5000 });
        this.disableBtnSave = true;
      },
      error => {
        console.log("error: ", error);
      });
  }

}



