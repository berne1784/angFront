import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DiaCrearAnioComponent } from './dia-crear-anio.component';

describe('DiaCrearAnioComponent', () => {
  let component: DiaCrearAnioComponent;
  let fixture: ComponentFixture<DiaCrearAnioComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DiaCrearAnioComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DiaCrearAnioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
