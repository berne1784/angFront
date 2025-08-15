import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ListDetCauAccComponent } from './list-det-cau-acc.component';

describe('ListDetCauAccComponent', () => {
  let component: ListDetCauAccComponent;
  let fixture: ComponentFixture<ListDetCauAccComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ListDetCauAccComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ListDetCauAccComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
