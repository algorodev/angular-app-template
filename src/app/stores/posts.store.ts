import { signalStore, withState, withComputed, withMethods } from "@ngrx/signals";
import { inject, computed } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { patchState } from "@ngrx/signals";
import { firstValueFrom } from "rxjs";

export interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

interface PostsState {
  posts: Post[];
  loading: boolean;
  error: string | null;
  selectedId: number | null;
}

const initialState: PostsState = {
  posts: [],
  loading: false,
  error: null,
  selectedId: null,
};

export const PostsStore = signalStore(
  { providedIn: "root" },

  withState(initialState),

  withComputed(({ posts, selectedId }) => ({
    postCount: computed(() => posts().length),
    selectedPost: computed(() =>
      posts().find((p) => p.id === selectedId()) ?? null
    ),
  })),

  withMethods((store, http = inject(HttpClient)) => ({
    async loadPosts(limit = 10): Promise<void> {
      patchState(store, { loading: true, error: null });
      try {
        const posts = await firstValueFrom(
          http.get<Post[]>(
            `https://jsonplaceholder.typicode.com/posts?_limit=${limit}`
          )
        );
        patchState(store, { posts, loading: false });
      } catch (err) {
        patchState(store, {
          error: err instanceof Error ? err.message : "Failed to load posts",
          loading: false,
        });
      }
    },

    selectPost(id: number): void {
      patchState(store, { selectedId: id });
    },

    clearSelection(): void {
      patchState(store, { selectedId: null });
    },
  }))
);
