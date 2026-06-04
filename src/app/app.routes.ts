import { Routes } from "@angular/router";

export const routes: Routes = [
  {
    path: "",
    redirectTo: "posts",
    pathMatch: "full",
  },
  {
    path: "posts",
    loadComponent: () =>
      import("./pages/posts/posts.component").then((m) => m.PostsComponent),
  },
  {
    path: "posts/:id",
    loadComponent: () =>
      import("./pages/post-detail/post-detail.component").then(
        (m) => m.PostDetailComponent
      ),
  },
  {
    path: "**",
    loadComponent: () =>
      import("./pages/not-found/not-found.component").then(
        (m) => m.NotFoundComponent
      ),
  },
];
