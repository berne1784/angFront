import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ListPorAprobar } from './list-por-aprobar.component';

describe('ListDeterminaCausasComponent', () => {
  let component: ListPorAprobar;
  let fixture: ComponentFixture<ListPorAprobar>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ListPorAprobar ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ListPorAprobar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
