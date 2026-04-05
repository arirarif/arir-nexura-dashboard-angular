import { Component, signal } from '@angular/core';
import { email, form, FormField, required } from '@angular/forms/signals';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'coming-soon',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    FormField,
  ],
  template: `
    <div class="flex flex-auto items-center justify-center bg-neutral-50 p-4 sm:p-12 dark:bg-neutral-950">
      <div class="flex w-full max-w-5xl overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-900">

        <!-- Form side -->
        <div class="flex w-full max-w-md flex-col p-8 sm:p-12">
          <!-- Logo -->
          <svg width="110" height="26" viewBox="0 0 120 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 14 L10 4 L16 14 L10 24 Z" fill="#60a5fa" opacity="0.9"/>
            <path d="M10 4 L16 14 L10 18 Z" fill="#3b82f6"/>
            <text x="22" y="20" font-family="system-ui, sans-serif" font-size="15" font-weight="700" letter-spacing="1.5" fill="currentColor">NEXORA</text>
          </svg>

          <!-- Eyebrow -->
          <div class="mt-8 inline-flex w-fit items-center gap-x-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-blue-600 dark:border-blue-900/40 dark:bg-blue-950/30 dark:text-blue-300">
            <span class="size-1.5 rounded-full bg-blue-500"></span>
            Launching soon
          </div>

          <!-- Title -->
          <div class="leading-tight mt-4 text-4xl font-extrabold tracking-tight">
            Almost there!
          </div>
          <div class="mt-2 font-medium text-neutral-500">
            Be the first to know when we go live. Drop your email below.
          </div>

          <!-- Alert -->
          @if (isRegistered()) {
            <div
              class="mt-6 flex items-start gap-x-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800 dark:border-green-900/40 dark:bg-green-950/30 dark:text-green-300"
            >
              <span class="mt-0.5 size-1.5 shrink-0 rounded-full bg-green-500"></span>
              You're on the list! We'll email you when we launch.
            </div>
          }

          <!-- Form -->
          <form
            class="mt-8"
            (submit)="register($event)"
          >
            <mat-form-field class="w-full">
              <mat-label>Email address</mat-label>
              <input
                id="email"
                matInput
                [formField]="comingSoonForm.email"
              />
              <mat-error>
                @if (
                  comingSoonForm.email().touched() &&
                  comingSoonForm.email().invalid()
                ) {
                  @for (error of comingSoonForm.email().errors(); track error) {
                    {{ error.message }}
                  }
                }
              </mat-error>
            </mat-form-field>

            <button
              type="submit"
              matButton="filled"
              class="mt-4 w-full"
              [disabledInteractive]="isLoading()"
            >
              @if (isLoading()) {
                <mat-progress-spinner
                  class="[--mat-progress-spinner-active-indicator-color:var(--color-white)]"
                  mode="indeterminate"
                  [diameter]="24"
                />
              } @else {
                Notify me at launch
              }
            </button>

            <div class="mt-6 text-xs text-neutral-400">
              One email only. No newsletters. Unsubscribed automatically after launch.
            </div>
          </form>
        </div>

        <!-- Branded right panel -->
        <div
          class="relative hidden flex-auto items-center justify-center overflow-hidden rounded-r-2xl border-l border-white/[0.06] bg-gradient-to-br from-[#080f22] via-[#0e1f45] to-[#0a1a3a] p-8 sm:p-16 md:flex"
        >
          <div class="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent"></div>
          <!-- Grid -->
          <svg class="absolute inset-0 h-full w-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="cs-grid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" stroke-width="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#cs-grid)"/>
          </svg>
          <div class="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl"></div>
          <div class="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl"></div>

          <div class="relative z-10 w-full max-w-sm">
            <div class="text-5xl font-extrabold leading-tight tracking-tight text-white">
              Something<br />
              <span class="bg-gradient-to-r from-blue-300 to-blue-500 bg-clip-text text-transparent">big is coming.</span>
            </div>
            <div class="mt-6 text-lg leading-relaxed text-blue-100/50">
              We're putting the final touches on something you're going to love. Stay tuned.
            </div>
            <!-- Progress bar -->
            <div class="mt-12">
              <div class="flex items-center justify-between text-xs font-medium text-blue-200/60 mb-2">
                <span>Progress</span><span>74%</span>
              </div>
              <div class="h-1.5 w-full rounded-full bg-white/10">
                <div class="h-1.5 w-[74%] rounded-full bg-gradient-to-r from-blue-400 to-blue-600"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export default class ComingSoon {
  // State
  protected isRegistered = signal(false);
  protected isLoading = signal(false);

  protected comingSoonFormModel = signal({
    email: '',
  });
  protected comingSoonForm = form(this.comingSoonFormModel, (form) => {
    required(form.email, { message: 'Email address is required' });
    email(form.email, { message: 'Please enter a valid email address' });
  });

  register(event: Event) {
    event.preventDefault();

    this.isRegistered.set(false);
    this.isLoading.set(true);

    // Do the registration logic here (e.g., send the email to the server)

    setTimeout(() => {
      // Simulate a successful registration after a short delay
      this.isRegistered.set(true);

      // Reset the form
      this.comingSoonForm().reset({ email: '' });

      // Stop loading
      this.isLoading.set(false);
    }, 1500);
  }
}
