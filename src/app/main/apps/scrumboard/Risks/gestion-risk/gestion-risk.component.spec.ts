import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionIntRiskComponent } from './gestion-risk.component';

describe('GestionIntRiskComponent', () => {
  let component: GestionIntRiskComponent;
  let fixture: ComponentFixture<GestionIntRiskComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ GestionIntRiskComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GestionIntRiskComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
