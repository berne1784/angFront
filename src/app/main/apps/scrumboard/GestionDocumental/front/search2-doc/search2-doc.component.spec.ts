import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { Search2DocComponent } from './search2-doc.component';

describe('Search2DocComponent', () => {
  let component: Search2DocComponent;
  let fixture: ComponentFixture<Search2DocComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ Search2DocComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(Search2DocComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
