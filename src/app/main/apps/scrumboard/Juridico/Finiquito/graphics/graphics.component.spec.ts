import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { GraphicsContractsComponent } from './graphics.component';

describe('GraphicsComponent', () => {
  let component: GraphicsContractsComponent;
  let fixture: ComponentFixture<GraphicsContractsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ GraphicsContractsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GraphicsContractsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
