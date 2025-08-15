import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ListComplainsAnulaComponent } from './list-complains-anula.component';

describe('ListComplainsAnulaComponent', () => {
  let component: ListComplainsAnulaComponent;
  let fixture: ComponentFixture<ListComplainsAnulaComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ListComplainsAnulaComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ListComplainsAnulaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
