import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DiaCerReqEarComponent } from './dia-cer-req-ear.component';

describe('DiaCerReqEarComponent', () => {
  let component: DiaCerReqEarComponent;
  let fixture: ComponentFixture<DiaCerReqEarComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DiaCerReqEarComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DiaCerReqEarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
