import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { GlpiReporteComponentComponent } from './glpi-reporte-component.component';

describe('GlpiReporteComponentComponent', () => {
  let component: GlpiReporteComponentComponent;
  let fixture: ComponentFixture<GlpiReporteComponentComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ GlpiReporteComponentComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GlpiReporteComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
