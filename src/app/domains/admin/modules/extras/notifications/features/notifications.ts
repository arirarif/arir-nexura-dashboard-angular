import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatButtonToggleModule } from '@angular/material/button-toggle';

@Component({
  selector: 'notifications',
  imports: [MatButton, MatIcon, MatButtonToggleModule],
  template: `
    <div
      class="@container mx-auto flex w-full max-w-5xl flex-auto flex-col gap-4 p-6 sm:gap-8 lg:p-10"
    >
      <!-- Header -->
      <div class="flex flex-col gap-y-4 sm:flex-row sm:items-center sm:justify-between">
        <div class="flex flex-col gap-y-0.5">
          <div class="flex items-center gap-x-2.5">
            <div class="h-5 w-1 rounded-full bg-linear-to-b from-amber-400 to-amber-600"></div>
            <div class="text-xl font-semibold tracking-tighter sm:text-2xl">
              Activity Feed
            </div>
          </div>
          <div class="pl-3.5 font-medium text-neutral-500">
            Application wide activities are listed here as individual items,
            starting with the most recent.
          </div>
        </div>

        <div class="flex items-center gap-x-3">
          <mat-button-toggle-group value="all">
            <mat-button-toggle value="all">All</mat-button-toggle>
            <mat-button-toggle value="unread">Unread</mat-button-toggle>
          </mat-button-toggle-group>
          <button matButton="outlined">
            <mat-icon svgIcon="check-check" />
            Mark all read
          </button>
        </div>
      </div>

      <!-- Timeline -->
      <div class="flex flex-col gap-y-12">
        <!-- Section: Yesterday -->
        <div class="flex flex-col items-start">
          <div
            class="mb-6 inline-flex items-center gap-x-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-700 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300"
          >
            <span class="size-1.5 rounded-full bg-blue-500"></span>
            Yesterday
          </div>

          <!-- Item: Submission accepted -->
          <div class="relative flex gap-x-4 pb-10">
            <div
              class="absolute inset-y-0 left-5 -z-10 w-0.5 -translate-x-px bg-neutral-200 dark:bg-neutral-800"
            ></div>
            <div
              class="flex size-10 shrink-0 items-center justify-center rounded-full bg-amber-500/15 ring-4 ring-white dark:ring-neutral-950"
            >
              <mat-icon
                class="size-4 text-amber-600 dark:text-amber-400"
                svgIcon="star"
              />
            </div>
            <div class="flex flex-col">
              <div class="text-md font-medium">
                Your submission has been accepted
              </div>
              <div class="text-sm text-neutral-500">Mar 31, 7:30 PM</div>
              <div
                class="mt-3 rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 dark:border-neutral-800 dark:bg-neutral-900"
              >
                <p class="font-medium">
                  Congratulations! Your submission has been accepted.
                </p>
                <p class="mt-1 text-neutral-600 dark:text-neutral-400">
                  Hello Brian, we are pleased to inform you that your submission
                  has been accepted. Let us know if you have any questions or
                  need further assistance.
                </p>
              </div>
            </div>
          </div>

          <!-- Item: Added to project -->
          <div class="relative flex gap-x-4 pb-10">
            <div
              class="absolute inset-y-0 left-5 -z-10 w-0.5 -translate-x-px bg-neutral-200 dark:bg-neutral-800"
            ></div>
            <div
              class="flex size-10 shrink-0 items-center justify-center rounded-full bg-purple-500/15 ring-4 ring-white dark:ring-neutral-950"
            >
              <mat-icon
                class="size-4 text-purple-600 dark:text-purple-400"
                svgIcon="user-round-plus"
              />
            </div>
            <div class="flex flex-col">
              <div class="text-md font-medium">
                <span class="font-semibold">Leo Gill</span> added you to
                <span class="font-semibold">Top Secret Project</span> group and assigned you
                as a <span class="inline-flex items-center rounded-md bg-purple-100 px-1.5 py-0.5 text-xs font-semibold text-purple-700 dark:bg-purple-900/50 dark:text-purple-300">Project Manager</span>
              </div>
              <div class="text-sm text-neutral-500">Mar 31, 7:05 PM</div>
            </div>
          </div>

          <!-- Item: Unread mails -->
          <div class="relative flex gap-x-4 pb-10">
            <div
              class="absolute inset-y-0 left-5 -z-10 w-0.5 -translate-x-px bg-neutral-200 dark:bg-neutral-800"
            ></div>
            <div
              class="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-500/15 ring-4 ring-white dark:ring-neutral-950"
            >
              <mat-icon
                class="size-4 text-blue-600 dark:text-blue-400"
                svgIcon="mail"
              />
            </div>
            <div class="flex flex-col">
              <div class="text-md font-medium">
                You have <span class="font-semibold text-blue-600 dark:text-blue-400">15 unread mails</span> across 3 mailboxes
              </div>
              <div class="text-sm text-neutral-500">Mar 31, 4:55 PM</div>
            </div>
          </div>

          <!-- Item: Container ready -->
          <div class="relative flex gap-x-4">
            <div
              class="flex size-10 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 ring-4 ring-white dark:ring-neutral-950"
            >
              <mat-icon
                class="size-4 text-emerald-600 dark:text-emerald-400"
                svgIcon="box"
              />
            </div>
            <div class="flex flex-col">
              <div class="text-md font-medium">
                Your container is <span class="font-semibold text-emerald-600 dark:text-emerald-400">ready to publish</span>
              </div>
              <div class="text-sm text-neutral-500">Mar 31, 2:55 PM</div>
            </div>
          </div>
        </div>

        <!-- Section: 2 days ago -->
        <div class="flex flex-col items-start">
          <div
            class="mb-6 inline-flex items-center gap-x-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-700 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300"
          >
            <span class="size-1.5 rounded-full bg-blue-500"></span>
            2 days ago
          </div>

          <!-- Item: Tina chat -->
          <div class="relative flex gap-x-4 pb-10">
            <div
              class="absolute inset-y-0 left-5 -z-10 w-0.5 -translate-x-px bg-neutral-200 dark:bg-neutral-800"
            ></div>
            <div
              class="flex size-10 shrink-0 items-center justify-center rounded-full bg-pink-500/15 ring-4 ring-white dark:ring-neutral-950"
            >
              <mat-icon
                class="size-4 text-pink-600 dark:text-pink-400"
                svgIcon="message-circle"
              />
            </div>
            <div class="flex flex-col">
              <div class="text-md font-medium">
                <span class="font-semibold">Tina Harris</span> started a chat with you
              </div>
              <div class="text-sm text-neutral-500">Mar 30, 7:30 PM</div>
            </div>
          </div>

          <!-- Item: Sophie message -->
          <div class="relative flex gap-x-4">
            <div
              class="flex size-10 shrink-0 items-center justify-center rounded-full bg-orange-500/15 ring-4 ring-white dark:ring-neutral-950"
            >
              <mat-icon
                class="size-4 text-orange-600 dark:text-orange-400"
                svgIcon="message-circle-dashed"
              />
            </div>
            <div class="flex flex-col">
              <div class="text-md font-medium">
                <span class="font-semibold">Sophie Stone</span> sent you a direct message
              </div>
              <div class="text-sm text-neutral-500">Mar 30, 7:05 PM</div>
            </div>
          </div>
        </div>

        <!-- Section: 3 days ago -->
        <div class="flex flex-col items-start">
          <div
            class="mb-6 inline-flex items-center gap-x-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-700 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-300"
          >
            <span class="size-1.5 rounded-full bg-blue-500"></span>
            3 days ago
          </div>

          <!-- Item: Friend request -->
          <div class="relative flex gap-x-4 pb-10">
            <div
              class="absolute inset-y-0 left-5 -z-10 w-0.5 -translate-x-px bg-neutral-200 dark:bg-neutral-800"
            ></div>
            <div
              class="flex size-10 shrink-0 items-center justify-center rounded-full bg-teal-500/15 ring-4 ring-white dark:ring-neutral-950"
            >
              <mat-icon
                class="size-4 text-teal-600 dark:text-teal-400"
                svgIcon="user-round-check"
              />
            </div>
            <div class="flex flex-col">
              <div class="text-md font-medium">
                <span class="font-semibold">Roger Murray</span> accepted your friend request
              </div>
              <div class="text-sm text-neutral-500">Mar 29, 7:05 PM</div>
            </div>
          </div>

          <!-- Item: Unread mails -->
          <div class="relative flex gap-x-4 pb-10">
            <div
              class="absolute inset-y-0 left-5 -z-10 w-0.5 -translate-x-px bg-neutral-200 dark:bg-neutral-800"
            ></div>
            <div
              class="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-500/15 ring-4 ring-white dark:ring-neutral-950"
            >
              <mat-icon
                class="size-4 text-blue-600 dark:text-blue-400"
                svgIcon="mail"
              />
            </div>
            <div class="flex flex-col">
              <div class="text-md font-medium">
                You have <span class="font-semibold text-blue-600 dark:text-blue-400">4 unread mails</span> across 2 mailboxes
              </div>
              <div class="text-sm text-neutral-500">Mar 29, 4:55 PM</div>
            </div>
          </div>

          <!-- Item: Submission -->
          <div class="relative flex gap-x-4">
            <div
              class="flex size-10 shrink-0 items-center justify-center rounded-full bg-amber-500/15 ring-4 ring-white dark:ring-neutral-950"
            >
              <mat-icon
                class="size-4 text-amber-600 dark:text-amber-400"
                svgIcon="star"
              />
            </div>
            <div class="flex flex-col">
              <div class="text-md font-medium">
                Your submission has been accepted! Sign-up for the final assignment will be ready in
                <span class="font-semibold">2 days</span>
              </div>
              <div class="text-sm text-neutral-500">Mar 29, 2:55 PM</div>
            </div>
          </div>
        </div>

        <!-- Load more -->
        <button matButton="outlined" class="self-center">
          <mat-icon svgIcon="chevrons-down" />
          Load older activity
        </button>
      </div>
    </div>
  `,
})
export default class Notifications {}
