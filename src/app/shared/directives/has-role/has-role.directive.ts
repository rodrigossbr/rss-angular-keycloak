import { Directive, effect, inject, input, TemplateRef, ViewContainerRef } from '@angular/core';
import { AuthService } from '@core/auth';

@Directive({
  selector: '[appHasRole]',
})
export class HasRoleDirective {
  private readonly authService = inject(AuthService);
  private readonly templateRef = inject(TemplateRef<unknown>);
  private readonly viewContainer = inject(ViewContainerRef);
  private hasView = false;

  public readonly appHasRole = input.required<string | readonly string[]>();

  public constructor() {
    effect(() => {
      const inputRoles = this.appHasRole();
      const requiredRoles = typeof inputRoles === 'string' ? [inputRoles] : inputRoles;
      const allowed = this.authService.hasAnyRole(requiredRoles);

      if (allowed && !this.hasView) {
        this.viewContainer.createEmbeddedView(this.templateRef);
        this.hasView = true;
      } else if (!allowed && this.hasView) {
        this.viewContainer.clear();
        this.hasView = false;
      }
    });
  }
}
