"use client";
import { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import { cn } from "cn";
import type { ApiPost } from "@/app/_types/Post";
import type { Category } from "@/app/_types/Category";
import ContentTagButtons from "@/app/_components/ContentTagButtons";

type SelectableCategory = Category & {
  isSelect: boolean;
};

const Page: React.FC = () => {
  const { id } = useParams() as { id: string };
  const router = useRouter();

  const [post, setPost] = useState<ApiPost | null>(null);
  const [categories, setCategories] = useState<SelectableCategory[] | null>(
    null,
  );
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [coverImageURL, setCoverImageURL] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const contentTextareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [postResponse, categoriesResponse] = await Promise.all([
          fetch(`/api/posts/${id}`, { cache: "no-store" }),
          fetch("/api/categories", { cache: "no-store" }),
        ]);

        if (!postResponse.ok) {
          throw new Error(`${postResponse.status}: ${postResponse.statusText}`);
        }
        if (!categoriesResponse.ok) {
          throw new Error(
            `${categoriesResponse.status}: ${categoriesResponse.statusText}`,
          );
        }

        const postData: ApiPost = await postResponse.json();
        const categoryData: Category[] = await categoriesResponse.json();
        const selectedCategoryIds = new Set(
          postData.categories.map(({ category }) => category.id),
        );

        setPost(postData);
        setTitle(postData.title);
        setContent(postData.content);
        setCoverImageURL(postData.coverImageURL);
        setCategories(
          categoryData.map((category) => ({
            ...category,
            isSelect: selectedCategoryIds.has(category.id),
          })),
        );
      } catch (error) {
        setErrorMessage(
          error instanceof Error
            ? `記事の取得に失敗しました: ${error.message}`
            : "記事の取得に失敗しました",
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch(`/api/admin/posts/${id}`, {
        method: "PUT",
        cache: "no-store",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          content,
          coverImageURL,
          categoryIds:
            categories
              ?.filter((category) => category.isSelect)
              .map((category) => category.id) ?? [],
        }),
      });

      if (!response.ok) {
        throw new Error(`${response.status}: ${response.statusText}`);
      }

      router.push("/admin/posts");
      router.refresh();
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? `記事の更新に失敗しました: ${error.message}`
          : "記事の更新に失敗しました",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!post || !window.confirm(`記事「${post.title}」を削除しますか？`)) {
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch(`/api/admin/posts/${id}`, {
        method: "DELETE",
        cache: "no-store",
      });
      if (!response.ok) {
        throw new Error(`${response.status}: ${response.statusText}`);
      }

      router.replace("/admin/posts");
      router.refresh();
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? `記事の削除に失敗しました: ${error.message}`
          : "記事の削除に失敗しました",
      );
      setIsSubmitting(false);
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

  if (!post) {
    return (
      <div role="alert" className="text-red-500">
        {errorMessage || "指定された記事は存在しません。"}
      </div>
    );
  }

  return (
    <main>
      <h1 className="mb-4 text-2xl font-bold">投稿記事の編集・削除</h1>

      {errorMessage && (
        <div role="alert" className="mb-4 text-red-500">
          {errorMessage}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className={cn("space-y-4", isSubmitting && "opacity-50")}
      >
        <div className="space-y-1">
          <label htmlFor="title" className="block font-bold">
            タイトル
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className="w-full border-2 px-2 py-1"
            required
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="content" className="block font-bold">
            本文
          </label>
          <textarea
            ref={contentTextareaRef}
            id="content"
            value={content}
            onChange={(event) => setContent(event.target.value)}
            className="h-48 w-full border-2 px-2 py-1"
            required
          />
          <ContentTagButtons
            textareaRef={contentTextareaRef}
            value={content}
            onChange={setContent}
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="coverImageURL" className="block font-bold">
            カバーイメージ (URL)
          </label>
          <input
            id="coverImageURL"
            type="url"
            value={coverImageURL}
            onChange={(event) => setCoverImageURL(event.target.value)}
            className="w-full border-2 px-2 py-1"
            required
          />
        </div>

        <div className="space-y-1">
          <div className="font-bold">カテゴリ</div>
          {categories?.length === 0 ? (
            <div className="text-gray-500">
              選択可能なカテゴリが存在しません。
            </div>
          ) : (
            <div className="flex flex-wrap gap-x-3.5">
              {categories?.map((category) => (
                <label key={category.id} className="flex space-x-1">
                  <input
                    type="checkbox"
                    checked={category.isSelect}
                    onChange={() =>
                      setCategories(
                        (currentCategories) =>
                          currentCategories?.map((item) =>
                            item.id === category.id
                              ? { ...item, isSelect: !item.isSelect }
                              : item,
                          ) ?? null,
                      )
                    }
                  />
                  <span>{category.name}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={handleDelete}
            disabled={isSubmitting}
            className="rounded-md bg-red-500 px-5 py-1 font-bold text-white hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            削除
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-md bg-indigo-500 px-5 py-1 font-bold text-white hover:bg-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            変更を保存
          </button>
        </div>
      </form>
    </main>
  );
};

export default Page;
