/*
Copyright 2020 Adobe
All Rights Reserved.
NOTICE: Adobe permits you to use, modify, and distribute this file in
accordance with the terms of the Adobe license agreement accompanying
it. If you have received this file from a source other than Adobe,
then your use, modification, or distribution of it requires the prior
written permission of Adobe.
*/
import { isDevMode } from '@angular/core';
import { Injectable } from '@angular/core';


@Injectable({
    providedIn: 'root'
})
export class ViewSDKClient {

    fileDownload:any;

    viewerConfig = {
        /* If true, tools such as sticky note, highlight, and so on appear in the upper toolbar. */
        showAnnotationTools: true,

        /* If true, form filling is enabled and users can edit fields. */
        enableFormFilling: true,

        /* If true, the left-hand pane in file preview displays. The pane allows user to toggle thumbnails on and off. */
        showLeftHandPanel: true,

        /* If true, a download button appears in the overflow menu on the top bar. */
        showDownloadPDF: false,

        /* If true, then a print PDF option appears in the overflow menu on the top bar. */
        showPrintPDF: false,

        /* If true, the page control toolbar displays. */
        showPageControls: true,

        /* 	If true, the page control toolbar is locked to the bottom bar and expands to the page width.
        End users can still dock/undock via the dock button on the page control toolbar. */
        dockPageControls: true,

        /* Allowed possible values are 'FIT_PAGE', 'FIT_WIDTH' or ''.
        FIT_WIDTH expands the page horizontally to the full width of the document pane; with this setting,
        the full page is unlikely to display on a single screen. Scrolling may be required.
        FIT_PAGE displays the entire page in the current view pane so that no scrolling is required.
        Note that end users can toggle the mode via the Fit Width button on the page controls bar (if present). */
        defaultViewMode: '',

        enableAnnotationAPIs: true,

        embedMode: "FULL_SCREEN"
        //embedMode: "LIGHT_BOX"
    };

    readyPromise: Promise<any> = new Promise((resolve) => {
        console.log(window.AdobeDC);
        //var adobe = new window.AdobeDC;
        if (window.AdobeDC) {
            console.log("LISTO LOS SERVICIOS READY")
            resolve("");
        } else {
            /* Wait for Adobe Document Services PDF Embed API to be ready */
            document.addEventListener('adobe_dc_view_sdk.ready', () => {
                console.log("LISTO LOS SERVICIOS")
                resolve("");
            });
        }
    });
    adobeDCView: any;

    ready() {
        return this.readyPromise;
    }    

    previewFile(divId: string, viewerConfig: any, fileName : string) {
        const config: any = {
            /* Pass your registered client id */
            //clientId: '6d7a18eea30140f79b9890c19ace0342',//SERVIDOR PRUEBAS
            clientId: '4a05015f181c478c9e920b155dd8a5e1' //SERVIDOR LOCAL
        };
        if (divId) { /* Optional only for Light Box embed mode */
            /* Pass the div id in which PDF should be rendered */
            config.divId = divId;
        }
        /* Initialize the AdobeDC View object */
        this.adobeDCView = new window.AdobeDC.View(config);

        const previewFilePromise = this.adobeDCView.previewFile
        (
            {
                content: 
                {
                    location: 
                    {
                        url: 'https://documentcloud.adobe.com/view-sdk-demo/PDFs/Bodea Brochure.pdf',
                    },
                },
                metaData: {
                    fileName,
                    id: '6d07d124-ac85-43b3-a867-36930f502ac6',
                }
            }, 
            viewerConfig
        );

         /*  Invoke the file preview API on Adobe DC View object */
         /*const previewFilePromise = this.adobeDCView.previewFile({
            // Pass information on how to access the file 
            content: {
                // Location of file where it is hosted 
                location: {
                    url: 'https://documentcloud.adobe.com/view-sdk-demo/PDFs/Bodea Brochure.pdf',
                },
            },
            // Pass meta data of file 
            metaData: {
                // file name 
                fileName,
                // file ID 
                id: '6d07d124-ac85-43b3-a867-36930f502ac6',
            }
        }, viewerConfig);*/

        return previewFilePromise;
    }


    previewFileUsingFilePromise(divId: string,viewerConfig: any, filePromise: Promise<string | ArrayBuffer>, fileName: any, profile, download : boolean) {
        const eventOptions = {
            // Pass the events to receive.
            // If no event is passed in listenOn, then all the annotation events will be received.
            /*listenOn: [
              "ANNOTATION_ADDED", "ANNOTATION_CLICKED", "ANNOTATION_UPDATED", "ANNOTATION_DELETED"
            ]*/
          };

        const saveOptions = {
            autoSaveFrequency: 0,
            enableFocusPolling: false,
            showSaveButton: true
        };

        download=false;

        const customFlags = {
            showToolbar: true,
            showDownloadPDF: false,
            showCommentsPanel: true,
            downloadWithAnnotations: true,
            showToolsOnTextSelection: true,
            printWithAnnotations: false,
            showAnnotationTools : true,
            embedMode : "FULL_SCREEN"
        }
        var clientId : any;

        if (isDevMode()) 
            {
                //clientId: '6d7a18eea30140f79b9890c19ace0342',//SERVIDOR PRUEBAS
                //clientId: '4a05015f181c478c9e920b155dd8a5e1' //SERVIDOR 
                clientId='9f73e53a121c4f52937cc881da4764cf'; //localhost        
                //clientId:'4fb6e133f0b14bb28884e1ab245cc7b2'//prod ddss
                //clientId:'103e31217a914fc1984a7bdaf7e62ac7'//prodd
            }
        else
            {
                //clientId: '6d7a18eea30140f79b9890c19ace0342',//SERVIDOR PRUEBAS
                //clientId: '4a05015f181c478c9e920b155dd8a5e1' //SERVIDOR 
                //clientId='9f73e53a121c4f52937cc881da4764cf' //localhost        
                //clientId:'4fb6e133f0b14bb28884e1ab245cc7b2'//prod ddss
                console.log('entra a modod prod');
                clientId='103e31217a914fc1984a7bdaf7e62ac7';//prodd
            }    

        const config: any = {
            /* Pass your registered client id */        
               
        };

        config.clientId=clientId;
        
        if (divId) { /* Optional only for Light Box embed mode */
            /* Pass the div id in which PDF should be rendered */
            config.divId = divId;
        }

        if(config.clientId=='9f73e53a121c4f52937cc881da4764cf')
        {
            console.log("API ADOBE - LOCALHOST");
        }
        else if (config.clientId=='103e31217a914fc1984a7bdaf7e62ac7')
        {
            console.log("API ADOBE - PROD");
        }
        else
        {
            console.log("API ADOBE - SRV-SERVDESARROLLO");
        }
        
        
        /* Initialize the AdobeDC View object */
        this.adobeDCView = new window.AdobeDC.View(config);

        /* Invoke the file preview API on Adobe DC View object */
        var previewFilePromise = this.adobeDCView.previewFile({
            /* Pass information on how to access the file */
            content: {
                /* pass file promise which resolve to arrayBuffer */
                promise: filePromise,
            },
            /* Pass meta data of file */
            metaData: {
                /* file name */
                fileName,
                id: '6d07d124-ac85-43b3-a867-36930f502ac6',
            }
        },viewerConfig);
        console.log('llega aqui antes de guardar',profile);
        this.registerSaveApiHandler(fileName, profile);
        //this.registerEventsHandler();

        /*previewFilePromise.then((adobeViewer: any) => {

            adobeViewer.getAnnotationManager().then((annotationManager: any) => {
                console.log(annotationManager);
                annotationManager.setConfig(customFlags)
                .then(() => console.log("Success"))
                .catch((error: any) => console.log(error));

                annotationManager.registerEventListener((event: any) => {
                    console.log(event.type, event.data);
                },
                    eventOptions
                );
                    // All annotation APIs can be invoked here
            });
        });*/

        return previewFilePromise;

    }

    registerSaveApiHandler(fileName, profile) {
        const saveOptions = {
            autoSaveFrequency: 0,
            enableFocusPolling: false,
            showSaveButton: true
        };

        console.log('llega aqui profile',profile);
        
        if (profile == undefined || profile == {}){
            profile = {
                userProfile: {
                    name: 'Invitado',
                }
            }
        }

        const saveApiHandler = (metaData: any, content: any, options: any) => {
            //console.log(metaData, content, options);
            var uint8Array = new Uint8Array(content);
            var blob = new Blob([uint8Array], { type: 'application/pdf' });

            //console.log("169",blob);

            this.fileDownload = new File([blob], fileName, { lastModified: new Date().getTime(), type: blob.type });

            //console.log("173",this.fileDownload);    
            return new Promise((resolve, reject) => {
                resolve({
                    code: window.AdobeDC.View.Enum.ApiResponseCode.SUCCESS,
                    data: {
                        metaData: { fileName: fileName }
                    }
                });
            });
        };

        this.adobeDCView.registerCallback(
            window.AdobeDC.View.Enum.CallbackType.SAVE_API,
            saveApiHandler,
            {showSaveButton: true}
        );

        this.adobeDCView.registerCallback(
            window.AdobeDC.View.Enum.CallbackType.GET_USER_PROFILE_API,
            function() {
               return new Promise((resolve, reject) => {
                  resolve({
                     code: window.AdobeDC.View.Enum.ApiResponseCode.SUCCESS,
                     data: profile
                  });
               });
            },
         {});  
    }

    registerEventsHandler() {
        /* Register the callback to receive the events */
        this.adobeDCView.registerCallback(
            /* Type of call back */
            window.AdobeDC.View.Enum.CallbackType.EVENT_LISTENER,
            /* call back function */
            (event: any) => {
                console.log(event);
                //console.log(event.data);
                if(event.type == 'DOCUMENT_DOWNLOAD'){
                    //this.fileDownload = event.data;
                }
            },
            /* options to control the callback execution */
            {
                /* Enable PDF analytics events on user interaction. */
                enablePDFAnalytics: true,
            }
        );
    }
}