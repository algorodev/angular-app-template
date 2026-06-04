import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";

@Component({
  selector: "app-not-found",
  standalone: true,
  imports: [RouterLink],
  template: `
    <div style="text-align: center; padding: 4rem 1rem;">
      <h1 style="font-size: 5rem; margin: 0; opacity: 0.15;">404</h1>
      <h2>Page not found</h2>
      <p>The page you are looking for doesn't exist.</p>
      <a routerLink="/posts">Go to Posts</a>
    </div>
  `,
})
export class NotFoundComponent {}
