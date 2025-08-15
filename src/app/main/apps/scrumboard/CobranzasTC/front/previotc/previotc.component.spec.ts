import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PreviotcComponent } from './previotc.component';

describe('PreviotcComponent', () => {
  let component: PreviotcComponent;
  let fixture: ComponentFixture<PreviotcComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PreviotcComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PreviotcComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
