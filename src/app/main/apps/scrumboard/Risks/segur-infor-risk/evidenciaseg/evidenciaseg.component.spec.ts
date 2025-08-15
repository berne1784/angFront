import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EvidenciasegComponent } from './evidenciaseg.component';

describe('EvidenciasegComponent', () => {
  let component: EvidenciasegComponent;
  let fixture: ComponentFixture<EvidenciasegComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EvidenciasegComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EvidenciasegComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
