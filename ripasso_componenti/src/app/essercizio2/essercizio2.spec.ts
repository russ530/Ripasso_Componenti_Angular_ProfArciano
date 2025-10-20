import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Essercizio2 } from './essercizio2';

describe('Essercizio2', () => {
  let component: Essercizio2;
  let fixture: ComponentFixture<Essercizio2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Essercizio2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Essercizio2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
