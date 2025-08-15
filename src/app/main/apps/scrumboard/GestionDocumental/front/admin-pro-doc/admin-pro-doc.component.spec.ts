import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminProDocComponent } from './admin-pro-doc.component';

describe('AdminDocsComponent', () => {
  let component: AdminProDocComponent;
  let fixture: ComponentFixture<AdminProDocComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AdminProDocComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminProDocComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
