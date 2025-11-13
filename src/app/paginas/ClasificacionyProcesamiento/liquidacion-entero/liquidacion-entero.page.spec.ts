import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LiquidacionEnteroPage } from './liquidacion-entero.page';

describe('LiquidacionEnteroPage', () => {
  let component: LiquidacionEnteroPage;
  let fixture: ComponentFixture<LiquidacionEnteroPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(LiquidacionEnteroPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
