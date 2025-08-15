import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CfgCierreMesComponent } from './cfg-cierre-mes.component';

describe('CfgCierreMesComponent', () => {
  let component: CfgCierreMesComponent;
  let fixture: ComponentFixture<CfgCierreMesComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CfgCierreMesComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CfgCierreMesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
