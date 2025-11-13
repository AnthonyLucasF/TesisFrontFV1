import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PesosPromediosPage } from './pesos-promedios.page';

describe('PesosPromediosPage', () => {
  let component: PesosPromediosPage;
  let fixture: ComponentFixture<PesosPromediosPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PesosPromediosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
