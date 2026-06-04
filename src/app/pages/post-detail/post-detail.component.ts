import { Component, OnInit, inject, input } from "@angular/core";
import { RouterLink } from "@angular/router";
import { PostsStore } from "../../stores/posts.store";

@Component({
  selector: "app-post-detail",
  standalone: true,
  imports: [RouterLink],
  template: `
    <a routerLink="/posts">&larr; Back</a>

    @if (store.selectedPost(); as post) {
      <article>
        <h1>{{ post.title }}</h1>
        <p>{{ post.body }}</p>
      </article>
    } @else {
      <p>Post not found.</p>
    }
  `,
})
export class PostDetailComponent implements OnInit {
  // Route param bound via withComponentInputBinding()
  id = input.required<string>();

  protected store = inject(PostsStore);

  ngOnInit(): void {
    this.store.selectPost(Number(this.id()));
  }
}
