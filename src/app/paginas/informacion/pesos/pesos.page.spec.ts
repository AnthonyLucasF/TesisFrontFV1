import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PesosPage } from './pesos.page';

describe('PesosPage', () => {
  let component: PesosPage;
  let fixture: ComponentFixture<PesosPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PesosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
