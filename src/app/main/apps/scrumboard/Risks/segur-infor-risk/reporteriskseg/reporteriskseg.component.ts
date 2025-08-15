import { Component, OnInit } from '@angular/core';
import { RiskService } from '../../../../_services/risk.service';
import { SicService } from 'src/app/_services/sic.service';
import { AuthenticationService } from 'src/app/_services/authentication.service';


@Component({
  selector: 'app-reporteriskseg',
  templateUrl: './reporteriskseg.component.html',
  styleUrls: ['./reporteriskseg.component.scss']
})
export class ReporterisksegComponent implements OnInit {

  constructor(public riskService: RiskService, private authenticationService: AuthenticationService, public SicService: SicService,) { }

  ngOnInit(): void {
  }

  generar() {
    this.riskService.getReportRiskSeg().subscribe(resp => {
      var curUser = this.authenticationService.currentUserValue;
      this.SicService.getResponseFile(resp.data, curUser.token).subscribe(respFile => {
        var filename = resp.data.substring(resp.data.lastIndexOf('/') + 1);
        let binaryData = [];
        binaryData.push(respFile);
        let downloadLink = document.createElement('a');
        downloadLink.href = window.URL.createObjectURL(new Blob(binaryData, { type: 'blob' }));
        downloadLink.setAttribute('download', filename);
        downloadLink.click();
      });
    }, err => {
    })
  }
}