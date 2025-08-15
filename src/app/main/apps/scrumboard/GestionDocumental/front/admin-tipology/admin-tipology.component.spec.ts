import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminTipologyComponent } from './admin-tipology.component';

describe('AdminTipologyComponent', () => {
  let component: AdminTipologyComponent;
  let fixture: ComponentFixture<AdminTipologyComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AdminTipologyComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminTipologyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
