import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportesDbComponent } from './reportes-db.component';

describe('ReportesDbComponent', () => {
  let component: ReportesDbComponent;
  let fixture: ComponentFixture<ReportesDbComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReportesDbComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReportesDbComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
