import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AprActComponent } from './apr-act.component';

describe('FillActComponent', () => {
  let component: AprActComponent;
  let fixture: ComponentFixture<AprActComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AprActComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AprActComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
