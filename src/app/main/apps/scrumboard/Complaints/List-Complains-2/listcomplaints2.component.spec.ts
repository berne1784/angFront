import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { Listcomplaints2Component } from './listcomplaints2.component';



describe('ListRiskAnaComponent', () => {
  let component: Listcomplaints2Component;
  let fixture: ComponentFixture<Listcomplaints2Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ Listcomplaints2Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(Listcomplaints2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
