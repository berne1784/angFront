import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SelTypeComponent } from './sel-type.component';

describe('SelTypeComponent', () => {
  let component: SelTypeComponent;
  let fixture: ComponentFixture<SelTypeComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SelTypeComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SelTypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
