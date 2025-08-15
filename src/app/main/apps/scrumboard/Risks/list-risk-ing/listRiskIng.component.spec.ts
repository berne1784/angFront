import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ListRiskIngComponent } from './listRiskIng.component';

describe('ListRiskIngComponent', () => {
  let component: ListRiskIngComponent;
  let fixture: ComponentFixture<ListRiskIngComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ListRiskIngComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ListRiskIngComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
