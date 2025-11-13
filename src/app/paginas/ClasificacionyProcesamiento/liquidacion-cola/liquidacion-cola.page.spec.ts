import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LiquidacionColaPage } from './liquidacion-cola.page';

describe('LiquidacionColaPage', () => {
  let component: LiquidacionColaPage;
  let fixture: ComponentFixture<LiquidacionColaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(LiquidacionColaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
