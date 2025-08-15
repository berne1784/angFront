import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminAtribComponent } from './admin-atrib.component';

describe('AdminAtribComponent', () => {
  let component: AdminAtribComponent;
  let fixture: ComponentFixture<AdminAtribComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AdminAtribComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminAtribComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
