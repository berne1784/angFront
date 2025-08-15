import { Component, OnDestroy, OnInit, ViewEncapsulation } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

import { fuseAnimations } from 'src/@fuse/animations';

import { ScrumboardService } from 'src/app/main/apps/scrumboard/scrumboard.service';
import { Board } from 'src/app/main/apps/scrumboard/board.model';
import { RiskService } from '../_services/risk.service';
import { AuthenticationService } from 'src/app/_services/authentication.service';
import { SicService } from 'src/app/_services/sic.service';
import { first } from 'rxjs/operators';

@Component({
    selector     : 'scrumboard',
    templateUrl  : './scrumboard.component.html',
    styleUrls    : ['./scrumboard.component.scss'],
    encapsulation: ViewEncapsulation.None,
    animations   : fuseAnimations
})
export class ScrumboardComponent implements OnInit, OnDestroy
{
    boards: any[];
    mostrar:boolean=false;

    // Private
    private _unsubscribeAll: Subject<any>;
    padre: any;
    hijos: any[];
    hijos2: any[]=[];
    data: any;

    /**
     * Constructor
     *
     * @param {Router} _router
     * @param {ScrumboardService} _scrumboardService
     */
    constructor(
        private  _router: Router,
        private authenticationService: AuthenticationService,
        public SicService: SicService,
        private _scrumboardService: ScrumboardService,
        public risk:RiskService,
        private activatedRoute: ActivatedRoute
    )
    {
        // Set the private defaults
        this._unsubscribeAll = new Subject();
    }

    // -----------------------------------------------------------------------------------------------------
    // @ Lifecycle hooks
    // -----------------------------------------------------------------------------------------------------

    /**
     * On init
     */
    ngOnInit(): void
    {
       
        




        this.data = this.activatedRoute.snapshot.paramMap.get('id');
        console.log('este es el id',this.data)
      
       
        this._scrumboardService.onBoardsChanged
            .pipe(takeUntil(this._unsubscribeAll))
            .subscribe(boards => {
                this.boards = boards;
                console.log('ESTOS SON LOS BOARDS');
                console.log(this.boards)
            });


            this.padre = this.boards.filter(t =>  t.uri =="#");
            //console.log('el res es:  ',this.padre)
            if(this.data=='0'){
                //console.log('entra en el trueee')
                this.mostrar=false;
            }else{
                //console.log('entra en el falseeee')
                this.mostrar=true; 
                this.hijos = this.boards.filter(t =>  t.idPadre ==this.data );
                this.hijos2.push({
                    icon: "arrow_back",
                    id: "QUE",
                    idPadre: "0",
                    image: "",
                    name: "REGRESAR",
                    orden: "",
                    uri:0
                })
                //console.log('el res es:  ',this.padre)
            }
            if(this.data==null){
                this.hijos2=[];
                this.mostrar=false;
            }
    }

    /**
     * On destroy
     */
    ngOnDestroy(): void
    {
        // Unsubscribe from all subscriptions
        this._unsubscribeAll.next();
        this._unsubscribeAll.complete();
    }
cambio(e){
    //console.log('este es el cambio',e)

    this.hijos = this.boards.filter(t =>  t.idPadre ==e.id );
    this.hijos2.push({
        icon: "arrow_back",
        id: "QUE",
        idPadre: "0",
        image: "",
        name: "REGRESAR",
        orden: "",
        uri:0
    })
    //console.log('el res es:  ',this.padre)

 if(e==0){
    this.hijos2=[]
    this.mostrar=false;
    localStorage.removeItem('idproceso');
 }else{
     localStorage.setItem('idproceso',e.id);
        this.mostrar=true;
    }
    
  

}
    // -----------------------------------------------------------------------------------------------------
    // @ Public methods
    // -----------------------------------------------------------------------------------------------------

    /**
     * New board
     */


    descargarreporte(){

    this.risk.getreport().pipe(first()).subscribe(resp => {
    //console.log('Datos:', resp.response);

    //window.open(resp.response, '_blank');
    var curUser = this.authenticationService.currentUserValue;
        this.SicService.getResponseFile(resp.response,curUser.token).pipe(first()).subscribe(respFile => {
        //console.log("Reponse File",respFile);
        var filename = resp.data.substring(resp.response.lastIndexOf('/')+1);
        let binaryData = [];
        binaryData.push(respFile);
        let downloadLink = document.createElement('a');
        downloadLink.href = window.URL.createObjectURL(new Blob(binaryData, { type: 'blob' }));
        downloadLink.setAttribute('download', filename);
        downloadLink.click();
      });

  }, err => {

    //console.log('error:   ' + err);

  })
    }
    descargarreportemapa(){

        this.risk.getreportmapa().pipe(first()).subscribe(resp => {
            //console.log('Datos:', resp.response);
            //window.open(resp.response, '_blank');
            var curUser = this.authenticationService.currentUserValue;
            this.SicService.getResponsePDFFile(resp.response,curUser.token).pipe(first()).subscribe(respFile => {
                //console.log("Response File",respFile);
                var filename = resp.data.substring(resp.response.lastIndexOf('/')+1);
                let file = new File([respFile], filename, {type: "application/pdf"});
                //console.log("File",file);
                let fileurl = URL.createObjectURL(file);
                //console.log("File URL",fileurl);
                window.open(fileurl,"_blank");
            });
        
          }, err => {
        
            //console.log('error:   ' + err);
        
          })
            }

    newBoard(): void
    {
        const newBoard = new Board({});
        this._scrumboardService.createNewBoard(newBoard).then(() => {
            this._router.navigate(['/apps/scrumboard/boards/' + newBoard.id + '/' + newBoard.uri]);
        });
    }
}
