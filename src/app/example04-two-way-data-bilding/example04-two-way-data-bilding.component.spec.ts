import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Example04TwoWayDataBildingComponent } from './example04-two-way-data-bilding.component';

describe('Example04TwoWayDataBildingComponent', () => {
  let component: Example04TwoWayDataBildingComponent;
  let fixture: ComponentFixture<Example04TwoWayDataBildingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Example04TwoWayDataBildingComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Example04TwoWayDataBildingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
