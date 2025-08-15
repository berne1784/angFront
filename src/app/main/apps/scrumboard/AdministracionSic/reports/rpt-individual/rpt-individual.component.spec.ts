import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RptIndividualComponent } from './rpt-individual.component';

describe('RptIndividualComponent', () => {
  let component: RptIndividualComponent;
  let fixture: ComponentFixture<RptIndividualComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RptIndividualComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RptIndividualComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
