import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { QueryActComponent } from './query-act.component';

describe('QueryActComponent', () => {
  let component: QueryActComponent;
  let fixture: ComponentFixture<QueryActComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ QueryActComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(QueryActComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
