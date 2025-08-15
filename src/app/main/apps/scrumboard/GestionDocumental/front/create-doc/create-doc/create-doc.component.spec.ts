import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateDocVerComponent } from './create-doc.component';

describe('CreateDocComponent', () => {
  let component: CreateDocVerComponent;
  let fixture: ComponentFixture<CreateDocVerComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CreateDocVerComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateDocVerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
