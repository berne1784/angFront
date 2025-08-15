import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ListAprobadasCaComponent } from './list-aprobadas-ca.component';

describe('ListAprobadasCaComponent', () => {
  let component: ListAprobadasCaComponent;
  let fixture: ComponentFixture<ListAprobadasCaComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ListAprobadasCaComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ListAprobadasCaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
