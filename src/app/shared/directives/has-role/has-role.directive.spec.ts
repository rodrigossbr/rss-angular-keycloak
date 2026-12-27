import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { AuthService } from '@core/auth';
import {
  createMockKeycloak,
  MockKeycloakInstance,
  provideMockKeycloak,
} from '@core/auth/testing/keycloak-test.mock';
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
  let keycloak: MockKeycloakInstance;

  beforeEach(async () => {
    localStorage.clear();
    keycloak = createMockKeycloak();
    await TestBed.configureTestingModule({
      imports: [HostComponent],
      providers: [provideMockKeycloak(keycloak)],
    }).compileComponents();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should render and clear views reactively as user roles change', () => {
    const auth = TestBed.inject(AuthService);
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('.admin-only')).toBeNull();
    expect(host.querySelector('.multi-role')).toBeNull();

    keycloak.authenticateAs('admin');
    auth.syncUser();
    fixture.detectChanges();
    expect(host.querySelector('.admin-only')).toBeTruthy();
    expect(host.querySelector('.multi-role')).toBeTruthy();

    keycloak.authenticateAs('user');
    auth.syncUser();
    fixture.detectChanges();
    expect(host.querySelector('.admin-only')).toBeNull();
    expect(host.querySelector('.multi-role')).toBeTruthy();

    keycloak.clearAuth();
    auth.syncUser();
    fixture.detectChanges();
    expect(host.querySelector('.multi-role')).toBeNull();
  });
});
