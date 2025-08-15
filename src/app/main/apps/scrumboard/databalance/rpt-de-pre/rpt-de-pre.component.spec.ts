import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RptDePreComponent } from './rpt-de-pre.component';

describe('RptDePreComponent', () => {
  let component: RptDePreComponent;
  let fixture: ComponentFixture<RptDePreComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RptDePreComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RptDePreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
