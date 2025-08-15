import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AprobVerComponent } from './aprob-ver.component';

describe('AprobVerComponent', () => {
  let component: AprobVerComponent;
  let fixture: ComponentFixture<AprobVerComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AprobVerComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AprobVerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
