import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LiquidacionesEnterosPage } from './liquidaciones-enteros.page';

describe('LiquidacionesEnterosPage', () => {
  let component: LiquidacionesEnterosPage;
  let fixture: ComponentFixture<LiquidacionesEnterosPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(LiquidacionesEnterosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
