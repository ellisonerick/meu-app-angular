import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Example03EventBildingComponent } from './example03-event-bilding.component';

describe('Example03EventBildingComponent', () => {
  let component: Example03EventBildingComponent;
  let fixture: ComponentFixture<Example03EventBildingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Example03EventBildingComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Example03EventBildingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
