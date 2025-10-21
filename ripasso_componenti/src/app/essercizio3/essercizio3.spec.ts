import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Essercizio3 } from './essercizio3';

describe('Essercizio3', () => {
  let component: Essercizio3;
  let fixture: ComponentFixture<Essercizio3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Essercizio3]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Essercizio3);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
