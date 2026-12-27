"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import type { ApiPost } from "@/app/_types/Post";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";

const Page: React.FC = () => {
  const [posts, setPosts] = useState<ApiPost[] | null>(null);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [deletingPostId, setDeletingPostId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        // 記事データを取得
        const response = await fetch("/api/posts", { cache: "no-store" });
        if (!response.ok) {
          throw new Error("データの取得に失敗しました");
        }
        const data: ApiPost[] = await response.json();
        setPosts(data);
      } catch (e) {
        setFetchError(
          e instanceof Error ? e.message : "予期せぬエラーが発生しました",
        );
      } finally {
        setIsLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const handleDelete = async (post: ApiPost) => {
    if (!window.confirm(`記事「${post.title}」を削除しますか？`)) {
      return;
    }

    setDeletingPostId(post.id);
    setFetchError(null);

    try {
      const response = await fetch(`/api/admin/posts/${post.id}`, {
        method: "DELETE",
        cache: "no-store",
      });
      if (!response.ok) {
        throw new Error(`${response.status}: ${response.statusText}`);
      }
      setPosts(
        (currentPosts) =>
          currentPosts?.filter(({ id }) => id !== post.id) ?? null,
      );
    } catch (error) {
      setFetchError(
        error instanceof Error
          ? `記事の削除に失敗しました: ${error.message}`
          : "記事の削除に失敗しました",
      );
    } finally {
      setDeletingPostId(null);
    }
  };

  if (isLoading) {
    return (
      <div className="text-gray-500">
        <FontAwesomeIcon icon={faSpinner} className="mr-1 animate-spin" />
        Loading...
      </div>
    );
  }

  if (fetchError && !posts) {
    return <div className="text-red-500">{fetchError}</div>;
  }

  if (!posts) {
    return null;
  }

  return (
    <main>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">投稿記事の一覧</h1>
        <Link
          href="/admin/posts/new"
          className="rounded-md bg-indigo-500 px-4 py-1 font-bold text-white hover:bg-indigo-600"
        >
          記事を作成
        </Link>
      </div>

      {fetchError && (
        <div role="alert" className="mb-4 text-red-500">
          {fetchError}
        </div>
      )}

      {posts.length === 0 ? (
        <div className="text-gray-500">
          （投稿記事は1件も作成されていません）
        </div>
      ) : (
        <ul className="overview-list divide-y divide-slate-300">
          {posts.map((post) => (
            <li
              key={post.id}
              className="flex items-center justify-between gap-4 py-3"
            >
              <span className="min-w-0 flex-1 font-medium">{post.title}</span>
              <div className="flex shrink-0 items-center gap-2">
                <Link
                  href={`/admin/posts/${post.id}`}
                  className="rounded-md bg-indigo-500 px-3 py-1 text-sm font-bold text-white hover:bg-indigo-600"
                >
                  編集
                </Link>
                <button
                  type="button"
                  onClick={() => handleDelete(post)}
                  disabled={deletingPostId !== null}
                  className="rounded-md bg-red-500 px-3 py-1 text-sm font-bold text-white hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {deletingPostId === post.id ? "削除中..." : "削除"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
};

export default Page;
