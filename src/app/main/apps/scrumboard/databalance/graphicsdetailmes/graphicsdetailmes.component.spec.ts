import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { GraphicsdetailmesComponent } from './graphicsdetailmes.component';

describe('GraphicsdetailmesComponent', () => {
  let component: GraphicsdetailmesComponent;
  let fixture: ComponentFixture<GraphicsdetailmesComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ GraphicsdetailmesComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GraphicsdetailmesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
