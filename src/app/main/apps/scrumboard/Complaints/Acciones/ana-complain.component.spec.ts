import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AnaComplainComponent } from './ana-complain.component';

describe('AnaRisksComponent', () => {
  let component: AnaComplainComponent;
  let fixture: ComponentFixture<AnaComplainComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AnaComplainComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AnaComplainComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
