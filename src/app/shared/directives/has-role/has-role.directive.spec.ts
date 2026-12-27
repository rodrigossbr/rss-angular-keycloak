import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { AUTH_PROVIDER, AuthService, MockOidcAuthAdapter } from '@core/auth';
import { HasRoleDirective } from './has-role.directive';

@Component({
  imports: [HasRoleDirective],
  template: `
    <div *appHasRole="'admin'" class="admin-only">Admin Content</div>
    <div *appHasRole="['admin', 'user']" class="multi-role">Any User Content</div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class HostComponent {}

describe('HasRoleDirective', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [HostComponent],
      providers: [{ provide: AUTH_PROVIDER, useClass: MockOidcAuthAdapter }],
    }).compileComponents();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should render and clear views reactively as user roles change', async () => {
    const auth = TestBed.inject(AuthService);
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('.admin-only')).toBeNull();
    expect(host.querySelector('.multi-role')).toBeNull();

    await auth.login('admin');
    fixture.detectChanges();
    expect(host.querySelector('.admin-only')).toBeTruthy();
    expect(host.querySelector('.multi-role')).toBeTruthy();

    await auth.login('user');
    fixture.detectChanges();
    expect(host.querySelector('.admin-only')).toBeNull();
    expect(host.querySelector('.multi-role')).toBeTruthy();

    await auth.logout();
    fixture.detectChanges();
    expect(host.querySelector('.multi-role')).toBeNull();
  });
});
