import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RptActExcGasComponent} from './rpt-act-exc-gas.component';

describe('RptActExcGasComponent', () => {
  let component: RptActExcGasComponent;
  let fixture: ComponentFixture<RptActExcGasComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RptActExcGasComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RptActExcGasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
