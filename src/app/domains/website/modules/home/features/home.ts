import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'website-home',
  imports: [RouterLink, MatButton, MatIcon],
  template: `
    <div class="flex min-h-screen flex-col bg-white dark:bg-neutral-950">
      <!-- Navigation -->
      <nav class="sticky top-0 z-50 border-b border-neutral-200/60 bg-white/80 backdrop-blur-xl dark:border-neutral-800/60 dark:bg-neutral-950/80">
        <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <svg width="120" height="28" viewBox="0 0 120 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 14 L10 4 L16 14 L10 24 Z" fill="#60a5fa" opacity="0.9"/>
            <path d="M10 4 L16 14 L10 18 Z" fill="#3b82f6"/>
            <text x="22" y="20" font-family="system-ui, sans-serif" font-size="15" font-weight="700" letter-spacing="1.5" fill="currentColor">NEXORA</text>
          </svg>
          <div class="flex items-center gap-x-6">
            <a class="hidden text-sm font-medium text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white sm:block" href="#features">Features</a>
            <a class="hidden text-sm font-medium text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white sm:block" href="#stats">Metrics</a>
            <a class="hidden text-sm font-medium text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white sm:block" href="#testimonials">Testimonials</a>
            <a matButton="outlined" routerLink="/auth/sign-in">Sign in</a>
            <a matButton="filled" routerLink="/admin">Open Dashboard</a>
          </div>
        </div>
      </nav>

      <!-- Hero Section -->
      <section class="relative overflow-hidden">
        <!-- Background effects -->
        <div class="pointer-events-none absolute inset-0 bg-linear-to-b from-blue-50/50 via-transparent to-transparent dark:from-blue-950/20"></div>
        <div class="pointer-events-none absolute -top-40 left-1/2 h-150 w-200 -translate-x-1/2 rounded-full bg-blue-400/10 blur-3xl dark:bg-blue-600/10"></div>

        <div class="relative mx-auto max-w-7xl px-6 pb-24 pt-20 text-center sm:pt-32 lg:px-8">
          <!-- Badge -->
          <div class="mb-8 inline-flex items-center gap-x-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-sm font-medium text-blue-700 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300">
            <span class="size-1.5 rounded-full bg-blue-500"></span>
            New: AI-Powered Analytics is here
          </div>

          <h1 class="mx-auto max-w-4xl text-5xl font-extrabold tracking-tight text-neutral-900 sm:text-6xl lg:text-7xl dark:text-white">
            The workspace for
            <span class="bg-linear-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent dark:from-blue-400 dark:to-blue-300">modern teams</span>
          </h1>

          <p class="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
            Analytics, finance, project management, and team collaboration — all in one beautifully crafted platform. Stop switching between tools and start shipping faster.
          </p>

          <div class="mt-10 flex items-center justify-center gap-x-4">
            <a matButton="filled" class="text-base! px-8! py-3!" routerLink="/admin">
              Get Started Free
            </a>
            <a matButton="outlined" class="text-base! px-8! py-3!" routerLink="/admin/dashboards/analytics">
              Live Demo
            </a>
          </div>

          <p class="mt-4 text-sm text-neutral-500">No credit card required. Free forever for small teams.</p>

          <!-- Hero Dashboard Preview -->
          <div class="relative mx-auto mt-16 max-w-5xl">
            <div class="rounded-xl border border-neutral-200 bg-white p-2 shadow-2xl shadow-neutral-900/10 dark:border-neutral-800 dark:bg-neutral-900 dark:shadow-black/30">
              <div class="overflow-hidden rounded-lg border border-neutral-100 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950">
                <!-- Fake dashboard preview -->
                <div class="flex">
                  <!-- Mini sidebar -->
                  <div class="hidden w-48 border-r border-neutral-200 bg-linear-to-b from-[#080f22] to-[#0e1f45] p-4 sm:block">
                    <div class="mb-6 h-4 w-20 rounded bg-white/20"></div>
                    <div class="space-y-3">
                      <div class="h-3 w-24 rounded bg-white/10"></div>
                      <div class="h-3 w-20 rounded bg-blue-400/30"></div>
                      <div class="h-3 w-28 rounded bg-white/10"></div>
                      <div class="h-3 w-16 rounded bg-white/10"></div>
                      <div class="mt-6 h-3 w-24 rounded bg-white/10"></div>
                      <div class="h-3 w-20 rounded bg-white/10"></div>
                    </div>
                  </div>
                  <!-- Main area -->
                  <div class="flex-1 p-4 sm:p-6">
                    <div class="mb-4 flex items-center justify-between">
                      <div class="h-4 w-32 rounded bg-neutral-200 dark:bg-neutral-700"></div>
                      <div class="h-6 w-20 rounded bg-blue-500/20"></div>
                    </div>
                    <div class="grid grid-cols-3 gap-3">
                      <div class="rounded-lg border border-neutral-200 p-3 dark:border-neutral-700">
                        <div class="mb-2 h-2 w-16 rounded bg-neutral-200 dark:bg-neutral-700"></div>
                        <div class="h-5 w-20 rounded bg-neutral-300 dark:bg-neutral-600"></div>
                        <div class="mt-2 h-1.5 w-12 rounded bg-green-400/50"></div>
                      </div>
                      <div class="rounded-lg border border-neutral-200 p-3 dark:border-neutral-700">
                        <div class="mb-2 h-2 w-16 rounded bg-neutral-200 dark:bg-neutral-700"></div>
                        <div class="h-5 w-20 rounded bg-neutral-300 dark:bg-neutral-600"></div>
                        <div class="mt-2 h-1.5 w-12 rounded bg-blue-400/50"></div>
                      </div>
                      <div class="rounded-lg border border-neutral-200 p-3 dark:border-neutral-700">
                        <div class="mb-2 h-2 w-16 rounded bg-neutral-200 dark:bg-neutral-700"></div>
                        <div class="h-5 w-20 rounded bg-neutral-300 dark:bg-neutral-600"></div>
                        <div class="mt-2 h-1.5 w-12 rounded bg-amber-400/50"></div>
                      </div>
                    </div>
                    <!-- Fake chart area -->
                    <div class="mt-4 h-32 rounded-lg border border-neutral-200 bg-linear-to-t from-blue-50 to-transparent dark:border-neutral-700 dark:from-blue-950/30">
                      <svg class="h-full w-full p-4 opacity-40" viewBox="0 0 400 100">
                        <polyline fill="none" stroke="#3b82f6" stroke-width="2" points="0,80 40,65 80,70 120,45 160,50 200,30 240,35 280,20 320,25 360,10 400,15"/>
                        <polyline fill="none" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="4" points="0,90 40,85 80,80 120,75 160,70 200,65 240,60 280,55 320,50 360,45 400,40"/>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <!-- Glow effect behind preview -->
            <div class="pointer-events-none absolute -inset-4 -z-10 rounded-2xl bg-linear-to-b from-blue-100 to-transparent opacity-60 blur-2xl dark:from-blue-900/30"></div>
          </div>
        </div>
      </section>

      <!-- Logos / Social Proof -->
      <section class="border-y border-neutral-200 bg-neutral-50 py-12 dark:border-neutral-800 dark:bg-neutral-900/50">
        <div class="mx-auto max-w-7xl px-6 text-center lg:px-8">
          <p class="text-sm font-medium uppercase tracking-widest text-neutral-500">Trusted by innovative teams at</p>
          <div class="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-50 grayscale">
            <div class="text-2xl font-bold tracking-tight text-neutral-400">Stripe</div>
            <div class="text-2xl font-bold tracking-tight text-neutral-400">Vercel</div>
            <div class="text-2xl font-bold tracking-tight text-neutral-400">Linear</div>
            <div class="text-2xl font-bold tracking-tight text-neutral-400">Notion</div>
            <div class="text-2xl font-bold tracking-tight text-neutral-400">Figma</div>
            <div class="text-2xl font-bold tracking-tight text-neutral-400">Raycast</div>
          </div>
        </div>
      </section>

      <!-- Features Section -->
      <section id="features" class="py-24">
        <div class="mx-auto max-w-7xl px-6 lg:px-8">
          <div class="text-center">
            <p class="text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">Features</p>
            <h2 class="mt-2 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-white">Everything you need, nothing you don't</h2>
            <p class="mx-auto mt-4 max-w-2xl text-neutral-600 dark:text-neutral-400">Built for speed, designed for clarity. Every feature works together seamlessly.</p>
          </div>

          <div class="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <!-- Feature 1 -->
            <div class="group relative rounded-2xl border border-neutral-200 bg-white p-8 transition-all hover:border-blue-200 hover:shadow-lg hover:shadow-blue-500/5 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-blue-900">
              <div class="mb-4 inline-flex rounded-xl bg-blue-500/10 p-3">
                <mat-icon class="text-blue-600 dark:text-blue-400" svgIcon="chart-area" />
              </div>
              <h3 class="text-lg font-semibold text-neutral-900 dark:text-white">Real-time Analytics</h3>
              <p class="mt-2 text-neutral-600 dark:text-neutral-400">Monitor visitor trends, conversions, and engagement with live charts and smart insights.</p>
            </div>

            <!-- Feature 2 -->
            <div class="group relative rounded-2xl border border-neutral-200 bg-white p-8 transition-all hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-500/5 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-emerald-900">
              <div class="mb-4 inline-flex rounded-xl bg-emerald-500/10 p-3">
                <mat-icon class="text-emerald-600 dark:text-emerald-400" svgIcon="chart-candlestick" />
              </div>
              <h3 class="text-lg font-semibold text-neutral-900 dark:text-white">Financial Overview</h3>
              <p class="mt-2 text-neutral-600 dark:text-neutral-400">Track revenue, expenses, and profit margins with beautiful financial dashboards.</p>
            </div>

            <!-- Feature 3 -->
            <div class="group relative rounded-2xl border border-neutral-200 bg-white p-8 transition-all hover:border-amber-200 hover:shadow-lg hover:shadow-amber-500/5 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-amber-900">
              <div class="mb-4 inline-flex rounded-xl bg-amber-500/10 p-3">
                <mat-icon class="text-amber-600 dark:text-amber-400" svgIcon="folder-kanban" />
              </div>
              <h3 class="text-lg font-semibold text-neutral-900 dark:text-white">Project Management</h3>
              <p class="mt-2 text-neutral-600 dark:text-neutral-400">Plan sprints, track issues, and manage budgets with intuitive project tools.</p>
            </div>

            <!-- Feature 4 -->
            <div class="group relative rounded-2xl border border-neutral-200 bg-white p-8 transition-all hover:border-pink-200 hover:shadow-lg hover:shadow-pink-500/5 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-pink-900">
              <div class="mb-4 inline-flex rounded-xl bg-pink-500/10 p-3">
                <mat-icon class="text-pink-600 dark:text-pink-400" svgIcon="contact-round" />
              </div>
              <h3 class="text-lg font-semibold text-neutral-900 dark:text-white">Team Collaboration</h3>
              <p class="mt-2 text-neutral-600 dark:text-neutral-400">Manage contacts, assign roles, and keep your entire team connected and in sync.</p>
            </div>

            <!-- Feature 5 -->
            <div class="group relative rounded-2xl border border-neutral-200 bg-white p-8 transition-all hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/5 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-indigo-900">
              <div class="mb-4 inline-flex rounded-xl bg-indigo-500/10 p-3">
                <mat-icon class="text-indigo-600 dark:text-indigo-400" svgIcon="list-todo" />
              </div>
              <h3 class="text-lg font-semibold text-neutral-900 dark:text-white">Task Management</h3>
              <p class="mt-2 text-neutral-600 dark:text-neutral-400">Drag-and-drop tasks, organize by sections, and never miss a deadline again.</p>
            </div>

            <!-- Feature 6 -->
            <div class="group relative rounded-2xl border border-neutral-200 bg-white p-8 transition-all hover:border-cyan-200 hover:shadow-lg hover:shadow-cyan-500/5 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-cyan-900">
              <div class="mb-4 inline-flex rounded-xl bg-cyan-500/10 p-3">
                <mat-icon class="text-cyan-600 dark:text-cyan-400" svgIcon="settings" />
              </div>
              <h3 class="text-lg font-semibold text-neutral-900 dark:text-white">Fully Customizable</h3>
              <p class="mt-2 text-neutral-600 dark:text-neutral-400">Dark mode, theming, i18n, and flexible layouts. Make it yours in every way.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Stats Section -->
      <section id="stats" class="border-y border-neutral-200 bg-linear-to-br from-[#080f22] via-[#0e1f45] to-[#0a1a3a] py-24 dark:border-neutral-800">
        <div class="mx-auto max-w-7xl px-6 lg:px-8">
          <div class="text-center">
            <h2 class="text-3xl font-bold tracking-tight text-white sm:text-4xl">Trusted by thousands of teams worldwide</h2>
            <p class="mt-4 text-blue-100/50">Numbers that speak for themselves</p>
          </div>
          <div class="mt-16 grid grid-cols-2 gap-8 sm:grid-cols-4">
            <div class="text-center">
              <div class="text-4xl font-bold text-white sm:text-5xl">17k+</div>
              <div class="mt-2 text-sm font-medium text-blue-200/60">Active Teams</div>
            </div>
            <div class="text-center">
              <div class="text-4xl font-bold text-white sm:text-5xl">99.9%</div>
              <div class="mt-2 text-sm font-medium text-blue-200/60">Uptime SLA</div>
            </div>
            <div class="text-center">
              <div class="text-4xl font-bold text-white sm:text-5xl">4.9</div>
              <div class="mt-2 text-sm font-medium text-blue-200/60">Average Rating</div>
            </div>
            <div class="text-center">
              <div class="text-4xl font-bold text-white sm:text-5xl">150+</div>
              <div class="mt-2 text-sm font-medium text-blue-200/60">Countries</div>
            </div>
          </div>
        </div>
      </section>

      <!-- Testimonials -->
      <section id="testimonials" class="py-24">
        <div class="mx-auto max-w-7xl px-6 lg:px-8">
          <div class="text-center">
            <p class="text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">Testimonials</p>
            <h2 class="mt-2 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-white">Loved by teams everywhere</h2>
          </div>

          <div class="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div class="rounded-2xl border border-neutral-200 bg-white p-8 dark:border-neutral-800 dark:bg-neutral-900">
              <div class="flex items-center gap-x-1 text-amber-400">
                <mat-icon class="size-4" svgIcon="star" />
                <mat-icon class="size-4" svgIcon="star" />
                <mat-icon class="size-4" svgIcon="star" />
                <mat-icon class="size-4" svgIcon="star" />
                <mat-icon class="size-4" svgIcon="star" />
              </div>
              <p class="mt-4 text-neutral-600 dark:text-neutral-400">"Nexora completely replaced 4 different tools we were paying for. The finance dashboard alone saved us hours every week."</p>
              <div class="mt-6 flex items-center gap-x-3">
                <div class="flex size-10 items-center justify-center rounded-full bg-linear-to-br from-blue-500 to-blue-600 text-sm font-bold text-white">SJ</div>
                <div>
                  <div class="font-medium text-neutral-900 dark:text-white">Sarah Johnson</div>
                  <div class="text-sm text-neutral-500">VP of Engineering, TechCorp</div>
                </div>
              </div>
            </div>

            <div class="rounded-2xl border border-neutral-200 bg-white p-8 dark:border-neutral-800 dark:bg-neutral-900">
              <div class="flex items-center gap-x-1 text-amber-400">
                <mat-icon class="size-4" svgIcon="star" />
                <mat-icon class="size-4" svgIcon="star" />
                <mat-icon class="size-4" svgIcon="star" />
                <mat-icon class="size-4" svgIcon="star" />
                <mat-icon class="size-4" svgIcon="star" />
              </div>
              <p class="mt-4 text-neutral-600 dark:text-neutral-400">"The UI is stunning. Dark mode is perfect. My team actually enjoys using this dashboard, which is rare for admin tools."</p>
              <div class="mt-6 flex items-center gap-x-3">
                <div class="flex size-10 items-center justify-center rounded-full bg-linear-to-br from-emerald-500 to-emerald-600 text-sm font-bold text-white">MK</div>
                <div>
                  <div class="font-medium text-neutral-900 dark:text-white">Marcus Kim</div>
                  <div class="text-sm text-neutral-500">Product Designer, DesignLab</div>
                </div>
              </div>
            </div>

            <div class="rounded-2xl border border-neutral-200 bg-white p-8 dark:border-neutral-800 dark:bg-neutral-900">
              <div class="flex items-center gap-x-1 text-amber-400">
                <mat-icon class="size-4" svgIcon="star" />
                <mat-icon class="size-4" svgIcon="star" />
                <mat-icon class="size-4" svgIcon="star" />
                <mat-icon class="size-4" svgIcon="star" />
                <mat-icon class="size-4" svgIcon="star" />
              </div>
              <p class="mt-4 text-neutral-600 dark:text-neutral-400">"Setup took 5 minutes. The project dashboard gave us instant visibility into our sprint velocity and team performance."</p>
              <div class="mt-6 flex items-center gap-x-3">
                <div class="flex size-10 items-center justify-center rounded-full bg-linear-to-br from-amber-500 to-amber-600 text-sm font-bold text-white">EL</div>
                <div>
                  <div class="font-medium text-neutral-900 dark:text-white">Emma Liu</div>
                  <div class="text-sm text-neutral-500">CTO, StartupFlow</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="py-24">
        <div class="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <div class="rounded-3xl border border-neutral-200 bg-linear-to-b from-neutral-50 to-white p-12 sm:p-16 dark:border-neutral-800 dark:from-neutral-900 dark:to-neutral-950">
            <h2 class="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-white">Ready to transform your workflow?</h2>
            <p class="mx-auto mt-4 max-w-xl text-neutral-600 dark:text-neutral-400">Join 17,000+ teams already using Nexora to build, ship, and grow faster.</p>
            <div class="mt-8 flex items-center justify-center gap-x-4">
              <a matButton="filled" class="text-base! px-8! py-3!" routerLink="/admin">Start Free Trial</a>
              <a matButton="outlined" class="text-base! px-8! py-3!" routerLink="/auth/sign-in">Sign In</a>
            </div>
          </div>
        </div>
      </section>

      <!-- Footer -->
      <footer class="border-t border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900/50">
        <div class="mx-auto max-w-7xl px-6 py-12 lg:px-8">
          <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <svg width="100" height="24" viewBox="0 0 120 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 14 L10 4 L16 14 L10 24 Z" fill="#60a5fa" opacity="0.9"/>
                <path d="M10 4 L16 14 L10 18 Z" fill="#3b82f6"/>
                <text x="22" y="20" font-family="system-ui, sans-serif" font-size="15" font-weight="700" letter-spacing="1.5" fill="currentColor">NEXORA</text>
              </svg>
              <p class="mt-4 text-sm text-neutral-500">The modern workspace for teams that ship.</p>
            </div>
            <div>
              <h4 class="text-sm font-semibold text-neutral-900 dark:text-white">Product</h4>
              <ul class="mt-4 space-y-2 text-sm text-neutral-500">
                <li><a class="hover:text-neutral-900 dark:hover:text-white" href="#features">Features</a></li>
                <li><a class="hover:text-neutral-900 dark:hover:text-white" href="#stats">Pricing</a></li>
                <li><a class="hover:text-neutral-900 dark:hover:text-white" routerLink="/admin">Dashboard</a></li>
              </ul>
            </div>
            <div>
              <h4 class="text-sm font-semibold text-neutral-900 dark:text-white">Company</h4>
              <ul class="mt-4 space-y-2 text-sm text-neutral-500">
                <li><a class="hover:text-neutral-900 dark:hover:text-white" href="#">About</a></li>
                <li><a class="hover:text-neutral-900 dark:hover:text-white" href="#">Blog</a></li>
                <li><a class="hover:text-neutral-900 dark:hover:text-white" href="#">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 class="text-sm font-semibold text-neutral-900 dark:text-white">Legal</h4>
              <ul class="mt-4 space-y-2 text-sm text-neutral-500">
                <li><a class="hover:text-neutral-900 dark:hover:text-white" href="#">Privacy</a></li>
                <li><a class="hover:text-neutral-900 dark:hover:text-white" href="#">Terms</a></li>
                <li><a class="hover:text-neutral-900 dark:hover:text-white" href="#">Security</a></li>
              </ul>
            </div>
          </div>
          <div class="mt-12 border-t border-neutral-200 pt-8 text-center text-sm text-neutral-500 dark:border-neutral-800">
            &copy; 2026 Nexora. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  `,
})
export default class WebsiteHome {}
