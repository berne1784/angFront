import { Component,HostListener, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Params } from '@angular/router';
import { ListDocsService } from '../../../../servicios/list-docs.service';
import { first } from 'rxjs/operators';
import Swal from 'sweetalert2';
import {
  PDFProgressData,
  PdfViewerComponent,
  PDFDocumentProxy,
  PDFSource,
} from 'ng2-pdf-viewer';

@Component({
  selector: 'app-visor',
  templateUrl: './visor.component.html',
  styleUrls: ['./visor.component.scss']
})

export class VisorComponent implements OnInit {

  blocked: boolean;
  pdfSrc: string | PDFSource | ArrayBuffer;
  docDialog: boolean;
  val: any;
  pdf: any;
  isLoaded = false;
  outline: any[];
  error: any;
  progressData: PDFProgressData;
  page = 1;
  rotation = 0;
  zoom = 0.6;
  originalSize = false;
  isOutlineShown = false;
  pdfQuery = '';
  showAll = true;
  autoresize = false;
  fitToPage = false;
  renderText = true;
  stickToPage = false;
  mobile = false;
  private _showBorders = false;
  private _zoomScale: 'page-height' | 'page-fit' | 'page-width' = 'page-width';
 

  @ViewChild(PdfViewerComponent) private pdfComponent: PdfViewerComponent;


  constructor(private docService: ListDocsService, private rutaActiva: ActivatedRoute) { 
    //this.pdfSrc = "https://vadimdez.github.io/ng2-pdf-viewer/assets/pdf-test.pdf";
  }

  ngOnInit(): void {
    if (window.screen.width <= 768) {
      this.mobile = true;
    }
    this.rutaActiva.params.subscribe(
      (params: Params) => {
        this.viewDocument(params.path, params.filename);
      }
    );
  }


  viewDocument(path: any, filename: any) {
    this.blocked = true;
    var fileURL = null;
    console.log(path);
    console.log(filename);
    this.docService.descargarDocumento(`${path}${filename}`)
      .pipe(first())
      .subscribe(
        data => {
          console.log(data);
          this.blocked = false;
          var file = new Blob([data], { type: 'application/pdf' });
          fileURL = URL.createObjectURL(file);
          this.pdfSrc = fileURL;
          this.docDialog = true;
        },
        error => {
          this.blocked = false;
          console.log("ERROOOOOOORRRRRRR: " + error);
          Swal.fire({
            icon: 'warning',
            //title: 'Oops...',
            text: (`No se encontró el archivo ${filename}`),
            timer: 4000
          });
        });
  }


  
  /************************************** PDF OPTIONS **************************************/
  
  /**
   * Get pdf information after it's loaded
   * @param pdf
   */
   afterLoadComplete(pdf: PDFDocumentProxy) {
    this.pdf = pdf;
    this.isLoaded = true;

    this.loadOutline();
  }

  /**
   * Get outline
   */
   loadOutline() {
    this.pdf.getOutline().then((outline: any[]) => {
      this.outline = outline;
    });
  }

  /**
   * Handle error callback
   *
   * @param error
   */
   onError(error: any) {
     console.log(error);
    this.error = error; // set error

    if (error.name === 'PasswordException') {
      const password = prompt(
        'This document is password protected. Enter the password:'
      );

      if (password) {
        this.error = null;
        this.setPassword(password);
      }
    }
  }

  setPassword(password: string) {
    let newSrc;
    
    if (this.pdfSrc instanceof ArrayBuffer) {
      newSrc = { data: this.pdfSrc };
    } else if (typeof this.pdfSrc === 'string') {
      newSrc = { url: this.pdfSrc };
    } else {
      newSrc = { ...this.pdfSrc };
    }
    
    newSrc.password = password;
    this.pdfSrc = newSrc;
  }

  /**
   * Pdf loading progress callback
   * @param {PDFProgressData} progressData
   */
   onProgress(progressData: PDFProgressData) {
    console.log(progressData);
    this.progressData = progressData;
    
    this.isLoaded = progressData.loaded >= progressData.total;
    this.error = null; // clear error
  }

  /**
   * Page rendered callback, which is called when a page is rendered (called multiple times)
   *
   * @param {CustomEvent} e
   */
   pageRendered(e: CustomEvent) {
    //console.log('(page-rendered)', e);
  }

  /**
   * Navigate to destination
   * @param destination
   */
   navigateTo(destination: any) {     
    this.pdfComponent.pdfLinkService.navigateTo(destination);
  }

  /**
   * Render PDF preview on selecting file
   */
   onFileSelected() {
    const $pdf: any = document.querySelector('#file');

    if (typeof FileReader !== 'undefined') {
      const reader = new FileReader();

      reader.onload = (e: any) => {
        this.pdfSrc = e.target.result;
      };

      reader.readAsArrayBuffer($pdf.files[0]);
    }
  }

  /**
   * Scroll view
   */
   scrollToPage() {
    this.pdfComponent.pdfViewer.scrollPageIntoView({
      pageNumber: 3,
    });
  }

  toggleOutline() {
    this.isOutlineShown = !this.isOutlineShown;
  }

  rotate(angle: number) {
    this.rotation += angle;
  }

  incrementZoom(amount: number) {
    this.zoom += amount;
    this.fitToPage = true;
  }

  incrementPage(amount: number) {
    this.page += amount;
  }

  searchQueryChanged(newQuery: string) {

    if (newQuery !== this.pdfQuery) {
      this.pdfQuery = newQuery;
      this.pdfComponent.pdfFindController.executeCommand('find', {
        query: this.pdfQuery,
        highlightAll: true,           
      });
    } else {
      this.pdfComponent.pdfFindController.executeCommand('findagain', {
        query: this.pdfQuery,
        highlightAll: true,
      });
    }

  }

  getInt(value: number): number {
    return Math.round(value);
  }

  fitPage(): void {
    this.zoom = 0.6;
    this.rotation = 0;
    this.fitToPage = false;
  }

  @HostListener('window:resize', ['$event'])
  onResize(event) {
    if (event.target.innerWidth <= 768)
      this.mobile = true;
    else
      this.mobile = false;      
  }

}


