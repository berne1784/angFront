import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionOpoComponent } from './gestion-opo.component';

describe('GestionOpoComponent', () => {
  let component: GestionOpoComponent;
  let fixture: ComponentFixture<GestionOpoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ GestionOpoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GestionOpoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
