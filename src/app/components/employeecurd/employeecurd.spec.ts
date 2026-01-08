import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Employeecurd } from './employeecurd';

describe('Employeecurd', () => {
  let component: Employeecurd;
  let fixture: ComponentFixture<Employeecurd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Employeecurd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Employeecurd);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
