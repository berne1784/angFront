import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminPermComponent } from './admin-perm.component';

describe('AdminTipologyComponent', () => {
  let component: AdminPermComponent;
  let fixture: ComponentFixture<AdminPermComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AdminPermComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminPermComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
