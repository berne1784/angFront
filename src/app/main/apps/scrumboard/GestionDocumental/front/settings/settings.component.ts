import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { first } from 'rxjs/operators';
import { ListDocsService } from '../../servicios/list-docs.service';
import { Subscription } from 'rxjs/Subscription';
import { Location } from '@angular/common';
import { AuthenticationService } from 'src/app/_services/authentication.service';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss']
})
export class SettingsComponent implements OnInit {

  private _router: Subscription;
  private lastPoppedUrl: string;
  private yScrollStack: number[] = [];
  items: MenuItem[];
  currentUser: any;

  activeItem: MenuItem;

  constructor(public location: Location, private router: Router,
    public docService: ListDocsService,
    private authenticationService: AuthenticationService) 
  { 

  }

  ngOnInit() {
    this.items = []
    this.currentUser = (this.authenticationService.currentUserValue).detailUsers[0];
    this.getAdminMenu();
  }

  getAdminMenu() {
    console.log('usuario:', this.currentUser.username)
    this.docService.getAdminMenu(this.currentUser.username)
      .pipe(first())
      .subscribe(
        data => {
          this.Buildmenu(data.data.items)
        },
        error => {
          console.log("error MAO: " + error);
        });
  }

  ngAfterViewInit() {
  /*       this.runOnRouteChange();
   */  }

  isMaps(path) {
    var titlee = this.location.prepareExternalUrl(this.location.path());
    titlee = titlee.slice(1);
    if (path == titlee) {
      return false;
    }
    else {
      return true;
    }
  }

  runOnRouteChange(): void {
    if (window.matchMedia(`(min-width: 960px)`).matches && !this.isMac()) {
      const elemMainPanel = <HTMLElement>document.querySelector('.main-panel');
      /*  const ps = new PerfectScrollbar(elemMainPanel);
       ps.update(); */
    }
  }

  isMac(): boolean {
    let bool = false;
    if (navigator.platform.toUpperCase().indexOf('MAC') >= 0 || navigator.platform.toUpperCase().indexOf('IPAD') >= 0) {
      bool = true;
    }
    return bool;
  }

  Buildmenu(items) {

    /*this.padre = [{id: "DOC", id_padre : null, name : "MENU1"},
                    {id: "DOC1", id_padre : "DOC", name : "MENU1.1"},
                    {id: "DOC2", id_padre : "DOC", name : "MENU1.2"},
                      {id: "DOC3", id_padre : "DOC1", name : "MENU1.1.1"},
                      {id: "DOC4", id_padre : "DOC2", name : "MENU1.2.1"},
                        {id: "DOC5", id_padre : "DOC1", name : "MENU1.1.1.1"},
                        {id: "DOC6", id_padre : "DOC1", name : "MENU1.2.1.2"},
                    {id: "DOC7", id_padre : "DOC", name : "MENU1.2"}];
 */
    //console.log('ESTE ES EL PADREEEEEEEEEEEEEEEEE: ',items);
    /*   var arr = [
        {'id':"DOC" ,'parentid' : "",'label':'mao'},
        {'id':"USR2" ,'parentid' : "DOC",'label':'mao'},
        {'id':"USR" ,'parentid' : "",'label':'mao'},
        {'id':"USR3" ,'parentid' : "USR2",'label':'mao'},
      ]; */
    var arr = items;
    //console.log('EL ARREGLO FINAL',this.unflatten(arr));
    this.items = this.unflatten(arr);
  }

  unflatten(arr: any): any {
    var tree = [];
    var treeitems = [];
    var mappedArr = {};
    var arrElem;
    var mappedElem;

    // First map the nodes of the array to an object -> create a hash table.
    for (var i = 0, len = arr.length; i < len; i++) {
      arrElem = arr[i];
      mappedArr[arrElem.id] = arrElem;
      //console.log(mappedArr);
      mappedArr[arrElem.id]['items'] = [];
    }

    for (var id in mappedArr) {
      if (mappedArr.hasOwnProperty(id)) {
        mappedElem = mappedArr[id];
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

    //console.log('ESTE ES EL TREEEEEE: ',tree)
    tree.forEach(doc => {
      treeitems.push({ label: doc.name, icon: doc.icon, routerLink: doc.url })
    });
    return tree;
  }
}
