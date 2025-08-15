import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ListFiniquitosComponent } from './list-finiquitos.component';

describe('ListFiniquitosComponent', () => {
  let component: ListFiniquitosComponent;
  let fixture: ComponentFixture<ListFiniquitosComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ListFiniquitosComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ListFiniquitosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
