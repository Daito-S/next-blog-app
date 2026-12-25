import type { Category } from "./Category";
import type { CoverImageURL } from "./CoverImage";

export type Post = {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  categories: Category[];
  coverImage: CoverImageURL;
};

export type ApiPostCategory = {
  category: Category;
};

export type ApiPost = {
  id: string;
  title: string;
  content: string;
  coverImageURL: string;
  createdAt: string;
  updatedAt: string;
  categories: ApiPostCategory[];
};