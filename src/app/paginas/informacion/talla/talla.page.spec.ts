import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TallaPage } from './talla.page';

describe('TallaPage', () => {
  let component: TallaPage;
  let fixture: ComponentFixture<TallaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TallaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
