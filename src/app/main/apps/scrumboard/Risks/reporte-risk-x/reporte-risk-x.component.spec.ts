import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ReporteRiskXComponent } from './reporte-risk-x.component';

describe('ReporteRiskXComponent', () => {
  let component: ReporteRiskXComponent;
  let fixture: ComponentFixture<ReporteRiskXComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReporteRiskXComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReporteRiskXComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
