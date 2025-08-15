import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BackrequestComponent } from './backrequest.component';

describe('BackrequestComponent', () => {
  let component: BackrequestComponent;
  let fixture: ComponentFixture<BackrequestComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BackrequestComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BackrequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
