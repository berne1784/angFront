import { Component, OnInit } from "@angular/core";
import * as XLSX from 'xlsx';
import { RiskService } from '../../../_services/risk.service';
import { Router } from '@angular/router';

type AOA = any[][];

@Component({
  selector: 'app-upload-plan',
  templateUrl: './upload-plan.component.html',
  styleUrls: ['./upload-plan.component.scss']
})

export class UploadPlanComponent implements OnInit{
  arrayBuffer:any;
  file:File;
  data: AOA = [[1, 2], [3, 4]];
  banderaArchivo:boolean=false;
  contador:any;
  datosGuardar:any;
  listrie: any[];
  fileName: string = 'SheetJS.xlsx';
  registro:any[];
  
  constructor( public riskService: RiskService, public router: Router) { }

  ngOnInit(): void {
    this.banderaArchivo=false;
    this.data = [[1, 2], [3, 4]];
  }
  

  incomingfile(event){
    this.file= event.target.files[0]; 
  }

  Upload() {
    const fileReader = new FileReader();
      fileReader.onload = (e) => {
          this.arrayBuffer = fileReader.result;
          const data = new Uint8Array(this.arrayBuffer);
          const arr = new Array();
          for(var i = 0; i != data.length; ++i) arr[i] = String.fromCharCode(data[i]);
          const bstr = arr.join("");
          const workbook = XLSX.read(bstr, {type:"binary"});
          const first_sheet_name = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[first_sheet_name];
          this.datosGuardar=XLSX.utils.sheet_to_json(worksheet,{raw:true});
          //console.log(XLSX.utils.sheet_to_json(worksheet,{raw:true}));

      }
      fileReader.readAsArrayBuffer(this.file);
  }


  subirArchivo(evt: any) {
    
    const target: DataTransfer = <DataTransfer>(evt.target);
    if (target.files.length !== 1) throw new Error('Cannot use multiple files');
    const reader: FileReader = new FileReader();
    reader.onload = (e: any) => {
      /* read workbook */
      const bstr: string = e.target.result;
      //const wb: XLSX.WorkBook = XLSX.read(bstr, { type: 'binary' });
      const wb: XLSX.WorkBook = XLSX.read(bstr, {
        type: 'binary',
        cellDates: true
      });
      /* grab first sheet */
      const wsname: string = wb.SheetNames[0];
      const ws: XLSX.WorkSheet = wb.Sheets[wsname];

      /* save data */
      this.data = <AOA>(XLSX.utils.sheet_to_json(ws, { header: 1 }));
      const worksheet = wb.Sheets[wsname];
      const x= XLSX.utils.sheet_to_json(worksheet,{raw:true});
      this.datosGuardar= XLSX.utils.sheet_to_json(worksheet,{raw:true});
      //console.log(x);
      //console.log("length"+x.length);
      //console.log(this.data);
      this.contador=x.length;
      /**/



    };
    reader.readAsBinaryString(target.files[0]);
    this.banderaArchivo=true;
    this.riskService.borrarPlantilla().subscribe(resp => {
      this.guardar();
    }, err => {
    });
    /*console.log("datos a guardar");
    console.log(this.datosGuardar);
    for (let x of this.data){
    console.log(x);
    }*/


  }

  

  guardar(){
    for (let x of this.datosGuardar){
      //console.log("---------------");
      //console.log(x);
      this.riskService.almacenamientoPlantilla(x).subscribe(resp => {
      }, err => {
      });
    }
    this.router.navigate(['boards/RIE']);
  }




  

 


}
