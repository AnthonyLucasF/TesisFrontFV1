import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LiquidacionesColasPage } from './liquidaciones-colas.page';

describe('LiquidacionesColasPage', () => {
  let component: LiquidacionesColasPage;
  let fixture: ComponentFixture<LiquidacionesColasPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(LiquidacionesColasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
