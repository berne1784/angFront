import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MantenimientovyaComponent } from './mantenimientovya.component';

describe('MantenimientovyaComponent', () => {
  let component: MantenimientovyaComponent;
  let fixture: ComponentFixture<MantenimientovyaComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MantenimientovyaComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MantenimientovyaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
