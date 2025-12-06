import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LatestInsightComponent } from './latest-insight.component';

describe('LatestInsightComponent', () => {
  let component: LatestInsightComponent;
  let fixture: ComponentFixture<LatestInsightComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LatestInsightComponent]
    });
    fixture = TestBed.createComponent(LatestInsightComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
