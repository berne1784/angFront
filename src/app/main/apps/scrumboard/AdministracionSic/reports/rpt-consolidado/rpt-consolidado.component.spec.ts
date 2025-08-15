import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RptConsolidadoComponent } from './rpt-consolidado.component';

describe('RptConsolidadoComponent', () => {
  let component: RptConsolidadoComponent;
  let fixture: ComponentFixture<RptConsolidadoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RptConsolidadoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RptConsolidadoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
