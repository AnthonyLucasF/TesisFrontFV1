import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MateriasprimasPage } from './materiasprimas.page';

describe('MateriasprimasPage', () => {
  let component: MateriasprimasPage;
  let fixture: ComponentFixture<MateriasprimasPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MateriasprimasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
