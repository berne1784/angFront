import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CatRiskSegComponent } from './cat-risk-seg.component';

describe('CatRiskSegComponent', () => {
  let component: CatRiskSegComponent;
  let fixture: ComponentFixture<CatRiskSegComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CatRiskSegComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CatRiskSegComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
