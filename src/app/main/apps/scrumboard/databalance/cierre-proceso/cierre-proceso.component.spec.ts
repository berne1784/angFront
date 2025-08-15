import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CierreProcesoComponent } from './cierre-proceso.component';

describe('RptConMenComponent', () => {
  let component: CierreProcesoComponent;
  let fixture: ComponentFixture<CierreProcesoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CierreProcesoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CierreProcesoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
