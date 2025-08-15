import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifyDocComponent } from './modify-doc.component';

describe('ModifyDocComponent', () => {
  let component: ModifyDocComponent;
  let fixture: ComponentFixture<ModifyDocComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ModifyDocComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModifyDocComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
