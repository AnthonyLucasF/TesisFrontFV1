import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TallasPage } from './tallas.page';

describe('TallasPage', () => {
  let component: TallasPage;
  let fixture: ComponentFixture<TallasPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TallasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
