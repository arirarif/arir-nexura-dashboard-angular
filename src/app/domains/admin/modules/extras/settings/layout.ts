import { Component, inject } from '@angular/core';
import { MatFormField } from '@angular/material/input';
import { MatIcon } from '@angular/material/icon';
import { MatOption, MatSelect } from '@angular/material/select';
import { MatTabLink, MatTabNav, MatTabNavPanel } from '@angular/material/tabs';
import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';

@Component({
  selector: 'settings-layout',
  imports: [
    RouterOutlet,
    MatTabNav,
    MatTabLink,
    MatTabNavPanel,
    RouterLink,
    RouterLinkActive,
    MatFormField,
    MatSelect,
    MatOption,
    MatIcon,
  ],
  template: `
    <div
      class="@container mx-auto flex w-full max-w-5xl flex-auto flex-col gap-4 p-6 sm:gap-6 lg:p-10 lg:pt-8"
    >
      <!-- Header -->
      <div class="flex items-center justify-between gap-x-3">
        <div class="flex flex-col gap-y-0.5">
          <div class="flex items-center gap-x-2.5">
            <div class="h-5 w-1 rounded-full bg-linear-to-b from-slate-400 to-slate-600"></div>
            <div class="text-xl font-semibold tracking-tighter sm:text-2xl">
              Settings
            </div>
          </div>
          <div class="pl-3.5 text-neutral-500">
            Manage your account, security, billing, and team preferences.
          </div>
        </div>
      </div>

      <!-- Tabs -->
      <nav
        class="mb-2 hidden sm:flex"
        mat-tab-nav-bar
        [mat-stretch-tabs]="false"
        [tabPanel]="tabPanel"
        ngSkipHydration
      >
        @for (link of links; track link.id) {
          <a
            mat-tab-link
            routerLinkActive
            [routerLink]="link.route"
            [active]="rla.isActive"
            #rla="routerLinkActive"
          >
            <mat-icon class="mr-2 size-4" [svgIcon]="link.icon" />
            {{ link.label }}
          </a>
        }
      </nav>

      <!-- Mobile navigation -->
      <mat-form-field class="mb-2 w-full sm:hidden">
        <mat-select
          [value]="router.url"
          (selectionChange)="router.navigateByUrl($event.value)"
          #select
        >
          @for (link of links; track link.id) {
            <mat-option [value]="link.route">{{ link.label }}</mat-option>
          }
        </mat-select>
      </mat-form-field>

      <!-- Tab panel -->
      <mat-tab-nav-panel #tabPanel>
        <router-outlet />
      </mat-tab-nav-panel>
    </div>
  `,
})
export default class SettingsLayout {
  // Dependencies
  protected router = inject(Router);

  // State
  protected links = [
    {
      id: 'account',
      label: 'Account',
      icon: 'user',
      route: '/admin/settings/account',
    },
    {
      id: 'security',
      label: 'Security',
      icon: 'shield',
      route: '/admin/settings/security',
    },
    {
      id: 'plan-and-billing',
      label: 'Plan and Billing',
      icon: 'credit-card',
      route: '/admin/settings/plan-and-billing',
    },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: 'bell',
      route: '/admin/settings/notifications',
    },
    {
      id: 'team',
      label: 'Team',
      icon: 'users',
      route: '/admin/settings/team',
    },
  ];
}
