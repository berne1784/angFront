// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
    production: false,
    hmr: false,


    serverCREA: 'http://127.0.0.1:8280/servicioscrea', //SERVICIOS NUEVO LOGIN
    server: 'http://127.0.0.1:8280/serviciosenlinea', // SERVICIOS EN LINEA PARA EL LOGIN
    serverGD: 'http://127.0.0.1:8280/datascan-f2/api/web', //PARA EL SISTEMA DE GESTION DOCUMENTAL
    serverBalance: 'http://127.0.0.1:8280/databalance/api/web', //PARA EL SISTEMA DEL DATABALANCE
    serverGlpi: 'http://127.0.0.1:8280/glpi/api/web', // PARA EL SISTEMA DEL glpi
    serverAdmGdc: 'http://10.1.198.81:5000/apiDataScan', // PARA EL ADMINISTRADOR DE GESTION DOCUMENTAL
    serverMED: 'http://127.0.0.1:8280/medicina/api/web', //PARA EL SISTEMA DE MEDICINA
    serverDIR: 'http://127.0.0.1:8280/directorio/api/web',
    pathGlobalFiles: 'C:\\Users\\rvelastegui\\Desktop\\Archivos\\',


    /*
    //actual
    serverCREA: 'https://srv-servenlinea.coopcrea.fin.ec:8180/servicioscrea', //SERVICIOS NUEVO LOGIN
    server: 'https://srv-servenlinea.coopcrea.fin.ec:8180/serviciosenlinea', // SERVICIOS EN LINEA PARA EL LOGIN
    serverGD: 'https://srv-servenlinea.coopcrea.fin.ec:8180/datascan-f2/api/web', //PARA EL SISTEMA DE GESTION DOCUMENTAL
    serverBalance: 'https://srv-servenlinea.coopcrea.fin.ec:8180/databalance/api/web', //PARA EL SISTEMA DEL DATABALANCE
    serverGlpi: 'https://srv-servenlinea.coopcrea.fin.ec:8180/glpi/api/web', // PARA EL SISTEMA DEL glpi
    serverAdmGdc: 'https://srv-servenlinea.coopcrea.fin.ec/api', // PARA EL ADMINISTRADOR DE GESTION DOCUMENTAL
    serverMED: 'https://srv-servenlinea.coopcrea.fin.ec:8180/medicina/api/web', //PARA EL SISTEMA DE MEDICINA
    pathGlobalFiles:'/home/appdes/gestionDocumental/Digitales',
    serverDIR: 'https://srv-servenlinea.coopcrea.fin.ec:8180/directorio/api/web', //PARA EL SISTEMA DIRECTORIO TELEFONICO
    */

    //pathGlobalFiles:'C:\\Users\\amendez\\Desktop\\Archivos\\',
    clientId: '6d7a18eea30140f79b9890c19ace0342',
    /*
    serverGD: 'https://serviciosenlinea.crea.fin.ec:8180/datascan-f2/api/web',
    serverBalance:'https://serviciosenlinea.crea.fin.ec:8180/databalance/api/web',
    serverGlpi: 'https://serviciosenlinea.crea.fin.ec:8180/glpi/api/web',
    server: 'https://serviciosenlinea.crea.fin.ec:8180/serviciosenlinea',
    serverMED: 'https://serviciosenlinea.crea.fin.ec:8180/medicina/api/web',
    serverAdmGdc: 'https://srv-datascan-des.coopcrea.fin.ec/api',// PARA EL ADMINISTRADOR DE GESTION DOCUMENTAL
    pathGlobalFiles:'/home/appdes/gestionDocumental/Digitales',
    */

    timezone: 'http://worldtimeapi.org'
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
import 'zone.js/dist/zone-error';  // Included with Angular CLI.
