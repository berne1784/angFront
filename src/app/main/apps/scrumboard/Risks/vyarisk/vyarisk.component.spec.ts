import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { VyariskComponent } from './vyarisk.component';

describe('VyariskComponent', () => {
  let component: VyariskComponent;
  let fixture: ComponentFixture<VyariskComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ VyariskComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(VyariskComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
