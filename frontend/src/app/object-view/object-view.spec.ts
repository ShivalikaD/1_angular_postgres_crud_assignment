import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ObjectView } from './object-view';

describe('ObjectView', () => {
  let component: ObjectView;
  let fixture: ComponentFixture<ObjectView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ObjectView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ObjectView);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
