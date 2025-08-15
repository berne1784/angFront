import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { IdenRiskSegComponent } from './iden-risk-seg.component';

describe('IdenRiskSegComponent', () => {
  let component: IdenRiskSegComponent;
  let fixture: ComponentFixture<IdenRiskSegComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ IdenRiskSegComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(IdenRiskSegComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
