import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportecredComponent } from './reportecred.component';

describe('ReportecredComponent', () => {
  let component: ReportecredComponent;
  let fixture: ComponentFixture<ReportecredComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReportecredComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReportecredComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
