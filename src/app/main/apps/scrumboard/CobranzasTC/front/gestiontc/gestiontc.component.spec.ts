import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { GestiontcComponent } from './gestiontc.component';

describe('GestiontcComponent', () => {
  let component: GestiontcComponent;
  let fixture: ComponentFixture<GestiontcComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ GestiontcComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GestiontcComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
