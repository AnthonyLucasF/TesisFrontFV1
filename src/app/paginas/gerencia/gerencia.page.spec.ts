import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GerenciaPage } from './gerencia.page';

describe('GerenciaPage', () => {
  let component: GerenciaPage;
  let fixture: ComponentFixture<GerenciaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(GerenciaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
