import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ChargeDocComponent } from './chargedoc.component';

describe('SegRisksComponent', () => {
  let component: ChargeDocComponent;
  let fixture: ComponentFixture<ChargeDocComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ChargeDocComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ChargeDocComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
