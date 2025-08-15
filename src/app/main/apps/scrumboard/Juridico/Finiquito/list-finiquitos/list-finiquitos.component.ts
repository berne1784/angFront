import { Component, OnInit } from '@angular/core';
import { ConfirmationService } from 'primeng/api';
import { MessageService } from 'primeng/api';
import { FileUpload } from 'primeng/fileupload';
import { first } from 'rxjs/operators';
import Swal from "sweetalert2";
import { AuthenticationService } from "../../../../../../_services/authentication.service";
import {DatePipe} from '@angular/common';
import { Table } from 'primeng/table';
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-list-finiquitos',
  templateUrl: './list-finiquitos.component.html',
  styleUrls: ['./list-finiquitos.component.scss'],
  providers: [MessageService,ConfirmationService]
})
export class ListFiniquitosComponent implements OnInit {

  padre : any[];

  constructor(private messageService: MessageService, 
    private confirmationService : ConfirmationService,
    private authenticationService: AuthenticationService,
    private datePipe: DatePipe,
    private route: ActivatedRoute) { }

  //SAMPLE MENU ANIDADO
  ngOnInit(): void {

    /*this.padre = [{id: "DOC", id_padre : null, name : "MENU1"},
                    {id: "DOC1", id_padre : "DOC", name : "MENU1.1"},
                    {id: "DOC2", id_padre : "DOC", name : "MENU1.2"},
                      {id: "DOC3", id_padre : "DOC1", name : "MENU1.1.1"},
                      {id: "DOC4", id_padre : "DOC2", name : "MENU1.2.1"},
                        {id: "DOC5", id_padre : "DOC1", name : "MENU1.1.1.1"},
                        {id: "DOC6", id_padre : "DOC1", name : "MENU1.2.1.2"},
                    {id: "DOC7", id_padre : "DOC", name : "MENU1.2"}];

    console.log(this.padre);*/
    var arr = [
      {'id':"DOC" ,'parentid' : null},
      {'id':"USR2" ,'parentid' : "DOC"},
      {'id':"USR" ,'parentid' : null},
      {'id':"USR3" ,'parentid' : "USR2"},
    ];
  

    console.log(this.unflatten(arr));
  }

  unflatten(arr : any) : any {
    var tree = [];
    var mappedArr = {};
    var arrElem;
    var mappedElem;

    // First map the nodes of the array to an object -> create a hash table.
    for(var i = 0, len = arr.length; i < len; i++) {
      arrElem = arr[i];
      mappedArr[arrElem.id] = arrElem;
      mappedArr[arrElem.id]['items'] = [];
      console.log(JSON.stringify(mappedArr));
    }
    
    //console.log("aqui: "+JSON.stringify(mappedArr));

    for (var id in mappedArr) {
      console.log(id+" - "+mappedArr.hasOwnProperty(id));
      if (mappedArr.hasOwnProperty(id)) {
        mappedElem = mappedArr[id];
        console.log(mappedElem);
        // If the element is not at the root level, add it to its parent array of children.
        if (mappedElem.parentid) {
          mappedArr[mappedElem['parentid']]['items'].push(mappedElem);
        }
        // If the element is at the root level, add it to first level elements array.
        else {
          tree.push(mappedElem);
        }
      }
    }
    return tree;
  }
}