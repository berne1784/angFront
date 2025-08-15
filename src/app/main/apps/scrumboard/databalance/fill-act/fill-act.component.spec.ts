import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FillActComponent } from './fill-act.component';

describe('FillActComponent', () => {
  let component: FillActComponent;
  let fixture: ComponentFixture<FillActComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FillActComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FillActComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
