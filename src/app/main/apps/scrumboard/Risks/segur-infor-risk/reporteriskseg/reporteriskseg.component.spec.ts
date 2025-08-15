import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ReporterisksegComponent } from './reporteriskseg.component';

describe('ReporterisksegComponent', () => {
  let component: ReporterisksegComponent;
  let fixture: ComponentFixture<ReporterisksegComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReporterisksegComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReporterisksegComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
