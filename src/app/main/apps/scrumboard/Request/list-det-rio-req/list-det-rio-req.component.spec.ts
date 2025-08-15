import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ListDetRioReqComponent } from './list-det-rio-req.component';

describe('ListDetRioReqComponent', () => {
  let component: ListDetRioReqComponent;
  let fixture: ComponentFixture<ListDetRioReqComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ListDetRioReqComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ListDetRioReqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
