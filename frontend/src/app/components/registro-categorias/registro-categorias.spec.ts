import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistroCategorias } from './registro-categorias';

describe('RegistroCategorias', () => {
  let component: RegistroCategorias;
  let fixture: ComponentFixture<RegistroCategorias>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistroCategorias]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegistroCategorias);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
