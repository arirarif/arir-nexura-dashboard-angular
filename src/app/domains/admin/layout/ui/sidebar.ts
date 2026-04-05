import { Component } from '@angular/core';
import { Navigation } from '@/app/domains/admin/layout/ui/navigation';
import { User } from '@/app/domains/admin/layout/ui/user';

@Component({
  selector: 'admin-sidebar',
  imports: [Navigation, User],
  host: {
    class: 'flex w-full flex-auto flex-col',
  },
  template: `
    <!-- Header -->
    <div class="relative flex items-center gap-x-2.5 pt-5 pr-4 pb-0 pl-6">
      <!-- Top glow line -->
      <div class="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent"></div>

      <!-- Wordmark SVG -->
      <svg width="120" height="28" viewBox="0 0 120 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Icon mark: stylized diamond/bolt -->
        <path d="M4 14 L10 4 L16 14 L10 24 Z" fill="#60a5fa" opacity="0.9"/>
        <path d="M10 4 L16 14 L10 18 Z" fill="#3b82f6"/>
        <!-- Wordmark -->
        <text x="22" y="20" font-family="system-ui, sans-serif" font-size="15" font-weight="700" letter-spacing="1.5" fill="white">NEXORA</text>
      </svg>
    </div>

    <!-- Navigation -->
    <navigation class="mt-8 mb-4 flex-auto" />

    <!-- Spacer -->
    <div class="flex-auto"></div>

    <!-- Footer -->
    <div class="p-2">
      <user />
    </div>
  `,
})
export class AdminSidebar {}
