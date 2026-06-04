import { Injectable, signal, computed } from "@angular/core";

type Theme = "light" | "dark";

@Injectable({ providedIn: "root" })
export class ThemeService {
  private _theme = signal<Theme>(
    (localStorage.getItem("theme") as Theme) ?? "light"
  );

  readonly theme = this._theme.asReadonly();
  readonly isDark = computed(() => this._theme() === "dark");

  toggle(): void {
    const next: Theme = this._theme() === "light" ? "dark" : "light";
    this._theme.set(next);
    localStorage.setItem("theme", next);
    document.documentElement.setAttribute("data-theme", next);
  }
}
