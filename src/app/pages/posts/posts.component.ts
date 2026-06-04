import { Component, OnInit, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { PostsStore } from "../../stores/posts.store";

@Component({
  selector: "app-posts",
  standalone: true,
  imports: [RouterLink],
  template: `
    <h1>Posts</h1>

    @if (store.loading()) {
      <p class="loading">Loading...</p>
    } @else if (store.error()) {
      <p class="error">{{ store.error() }}</p>
    } @else {
      <ul class="post-list">
        @for (post of store.posts(); track post.id) {
          <li class="post-card">
            <a [routerLink]="['/posts', post.id]">
              <h2>{{ post.title }}</h2>
            </a>
            <p>{{ post.body }}</p>
          </li>
        } @empty {
          <li>No posts found.</li>
        }
      </ul>
    }
  `,
})
export class PostsComponent implements OnInit {
  protected store = inject(PostsStore);

  ngOnInit(): void {
    this.store.loadPosts(12);
  }
}
