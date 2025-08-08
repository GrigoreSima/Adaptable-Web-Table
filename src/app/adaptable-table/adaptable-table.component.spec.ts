import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdaptableTableComponent } from './adaptable-table.component';

describe('AdaptableTableComponent', () => {
  let component: AdaptableTableComponent;
  let fixture: ComponentFixture<AdaptableTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdaptableTableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdaptableTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
