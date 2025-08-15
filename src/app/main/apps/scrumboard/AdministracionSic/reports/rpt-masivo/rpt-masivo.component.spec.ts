import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RptMasivoComponent } from './rpt-masivo.component';

describe('RptMasivoComponent', () => {
  let component: RptMasivoComponent;
  let fixture: ComponentFixture<RptMasivoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RptMasivoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RptMasivoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
