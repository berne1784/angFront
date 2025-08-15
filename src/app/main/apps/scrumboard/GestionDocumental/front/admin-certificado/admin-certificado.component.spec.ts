import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminCertificadoComponent } from './admin-certificado.component';

describe('AdminCertificadoComponent', () => {
  let component: AdminCertificadoComponent;
  let fixture: ComponentFixture<AdminCertificadoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AdminCertificadoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminCertificadoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
