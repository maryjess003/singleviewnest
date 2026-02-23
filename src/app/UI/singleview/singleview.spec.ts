import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Singleviewpage } from './singleview';

describe('Singleviewpage', () => {
  let component: Singleviewpage;
  let fixture: ComponentFixture<Singleviewpage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Singleviewpage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Singleviewpage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
