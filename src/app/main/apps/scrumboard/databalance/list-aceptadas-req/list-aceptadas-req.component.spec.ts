import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ListAceptadasReqComponent } from './list-aceptadas-req.component';

describe('ListAceptadasReqComponent', () => {
  let component: ListAceptadasReqComponent;
  let fixture: ComponentFixture<ListAceptadasReqComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ListAceptadasReqComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ListAceptadasReqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
