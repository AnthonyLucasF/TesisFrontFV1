import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ControlesCochesPage } from './controles-coches.page';

describe('ControlesCochesPage', () => {
  let component: ControlesCochesPage;
  let fixture: ComponentFixture<ControlesCochesPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ControlesCochesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
