import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DescabezadosPage } from './descabezados.page';

describe('DescabezadosPage', () => {
  let component: DescabezadosPage;
  let fixture: ComponentFixture<DescabezadosPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DescabezadosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
