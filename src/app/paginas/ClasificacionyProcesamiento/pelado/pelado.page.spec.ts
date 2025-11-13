import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PeladoPage } from './pelado.page';

describe('PeladoPage', () => {
  let component: PeladoPage;
  let fixture: ComponentFixture<PeladoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PeladoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
