import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportetcComponent } from './reportetc.component';

describe('ReportetcComponent', () => {
  let component: ReportetcComponent;
  let fixture: ComponentFixture<ReportetcComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReportetcComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReportetcComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
