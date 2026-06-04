import { Component, inject } from "@angular/core";
import { RouterLink, RouterLinkActive } from "@angular/router";
import { ThemeService } from "../../services/theme.service";

@Component({
  selector: "app-nav",
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  styles: [
    `
      nav {
        display: flex;
        align-items: center;
        gap: 1.5rem;
        padding: 1rem 1.5rem;
        border-bottom: 1px solid var(--color-border);
        background: var(--color-surface);
      }

      .brand {
        font-weight: 700;
        font-size: 1.1rem;
        color: var(--color-text);
        text-decoration: none;
        margin-right: auto;

        &:hover {
          text-decoration: none;
        }
      }

      a {
        color: var(--color-text-muted);
        font-size: 0.95rem;

        &.active {
          color: var(--color-primary);
          font-weight: 600;
        }
      }

      button {
        background: none;
        border: 1px solid var(--color-border);
        border-radius: var(--radius);
        padding: 0.3rem 0.75rem;
        cursor: pointer;
        font-size: 0.9rem;
        color: var(--color-text);

        &:hover {
          background: var(--color-border);
        }
      }
    `,
  ],
  template: `
    <nav>
      <a class="brand" routerLink="/">Angular App</a>
      <a routerLink="/posts" routerLinkActive="active">Posts</a>
      <button (click)="theme.toggle()">
        {{ theme.isDark() ? '☀ Light' : '☾ Dark' }}
      </button>
    </nav>
  `,
})
export class NavComponent {
  protected theme = inject(ThemeService);
}
