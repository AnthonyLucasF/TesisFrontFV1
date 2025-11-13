import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PesoPromedioPage } from './peso-promedio.page';

describe('PesoPromedioPage', () => {
  let component: PesoPromedioPage;
  let fixture: ComponentFixture<PesoPromedioPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PesoPromedioPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
