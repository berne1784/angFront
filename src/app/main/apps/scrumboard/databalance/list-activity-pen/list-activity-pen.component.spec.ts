import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ListActivityPenComponent } from './list-activity-pen.component';

describe('ListActivityPenComponent', () => {
  let component: ListActivityPenComponent;
  let fixture: ComponentFixture<ListActivityPenComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ListActivityPenComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ListActivityPenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
