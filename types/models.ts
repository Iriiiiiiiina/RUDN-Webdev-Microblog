export interface UserInput {
  email: string;
  displayName: string;
}

export interface User extends UserInput {
  id: number;
  createdAt: string;
}

export interface CommentInput {
  body: string;
  authorId: number;
}

export interface PostInput extends CommentInput {
  title: string;
}

export type PostPatch = Partial<Pick<PostInput, "title" | "body">>;

interface Publication {
  id: number;
  body: string;
  author: Pick<User, "id" | "displayName">;
  createdAt: string;
}

export interface Post extends Publication {
  title: string;
  commentsCount: number;
}

export interface Comment extends Publication {
  postId: number;
}

export interface Feed {
  authorId?: number;
  q?: string;
  sort: "new" | "old" | "title";
  limit: number;
  page: number;
}
