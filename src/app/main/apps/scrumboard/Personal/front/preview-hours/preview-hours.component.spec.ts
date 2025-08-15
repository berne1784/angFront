import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PreviewHoursComponent } from './preview-hours.component';

describe('PreviewHoursComponent', () => {
  let component: PreviewHoursComponent;
  let fixture: ComponentFixture<PreviewHoursComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PreviewHoursComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PreviewHoursComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
