import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-bulk-create',
  templateUrl: './bulk-create.component.html',
  styleUrls: ['./bulk-create.component.scss']
})
export class BulkCreateComponent implements OnInit {

  constructor() { }
  convertedObj:any = "";
  convert(objArray) {
    console.log(objArray);
    this.convertedObj = JSON.stringify(objArray, null, 2);
  }
  onError(err) {
    this.convertedObj = err
    console.log(err);
  }
  ngOnInit(): void {
    var all = document.getElementById('csv');

    document.getElementById('csv').classList.remove("form-control")
    
    document.getElementById('csv').style.opacity='1';
    document.getElementById('csv').style.position='initial';
    document.getElementById('csv').style.backgroundImage='url(../../../../../../assets/images/backgrounds/addjj.png);'
    
    
   console.log('este es el componenteeeee: ',document.getElementById('csv').style)
  }

}
