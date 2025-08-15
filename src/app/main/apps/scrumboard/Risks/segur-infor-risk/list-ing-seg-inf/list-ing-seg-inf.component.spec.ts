import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ListIngSegInfComponent } from './list-ing-seg-inf.component';

describe('ListIngSegInfComponent', () => {
  let component: ListIngSegInfComponent;
  let fixture: ComponentFixture<ListIngSegInfComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ListIngSegInfComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ListIngSegInfComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
