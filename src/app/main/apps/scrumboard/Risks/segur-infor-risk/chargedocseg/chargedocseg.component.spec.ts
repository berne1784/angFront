import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ChargedocsegComponent } from './chargedocseg.component';

describe('ChargedocsegComponent', () => {
  let component: ChargedocsegComponent;
  let fixture: ComponentFixture<ChargedocsegComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ChargedocsegComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ChargedocsegComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
