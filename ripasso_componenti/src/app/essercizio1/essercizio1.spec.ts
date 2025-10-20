import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Essercizio1 } from './essercizio1';

describe('Essercizio1', () => {
  let component: Essercizio1;
  let fixture: ComponentFixture<Essercizio1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Essercizio1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Essercizio1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
