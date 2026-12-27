import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AUTH_PROVIDER, AuthService, MockOidcAuthAdapter } from '@core/auth';
import { Admin } from './admin';

describe('Admin', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Admin],
      providers: [
        provideRouter([]),
        { provide: AUTH_PROVIDER, useClass: MockOidcAuthAdapter },
      ],
    }).compileComponents();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should render admin console and security policy checklist', async () => {
    const auth = TestBed.inject(AuthService);
    await auth.login('admin');

    const fixture = TestBed.createComponent(Admin);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Console Administrativo (RBAC)');
    expect(el.querySelectorAll('.policy-item')).toHaveLength(5);
  });
});
