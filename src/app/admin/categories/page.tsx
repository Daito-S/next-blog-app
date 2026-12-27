"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import type { Category } from "@/app/_types/Category";

const Page: React.FC = () => {
  const [categories, setCategories] = useState<Category[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [deletingCategoryId, setDeletingCategoryId] = useState<string | null>(
    null,
  );

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("/api/categories", { cache: "no-store" });
        if (!response.ok) {
          throw new Error(`${response.status}: ${response.statusText}`);
        }
        const data: Category[] = await response.json();
        setCategories(data);
      } catch (error) {
        setErrorMessage(
          error instanceof Error
            ? `カテゴリの取得に失敗しました: ${error.message}`
            : "カテゴリの取得に失敗しました",
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const handleDelete = async (category: Category) => {
    if (
      !window.confirm(
        `カテゴリ「${category.name}」を削除しますか？投稿との関連付けも解除されます。`,
      )
    ) {
      return;
    }

    setDeletingCategoryId(category.id);
    setErrorMessage(null);

    try {
      const response = await fetch(`/api/admin/categories/${category.id}`, {
        method: "DELETE",
        cache: "no-store",
      });
      if (!response.ok) {
        throw new Error(`${response.status}: ${response.statusText}`);
      }
      setCategories((currentCategories) =>
        currentCategories?.filter(({ id }) => id !== category.id) ?? null,
      );
    } catch (error) {
      const message =
        error instanceof Error
          ? `カテゴリの削除に失敗しました: ${error.message}`
          : "カテゴリの削除に失敗しました";
      console.error(message);
      setErrorMessage(message);
    } finally {
      setDeletingCategoryId(null);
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

  return (
    <main>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">カテゴリの一覧</h1>
        <Link
          href="/admin/categories/new"
          className="rounded-md bg-indigo-500 px-4 py-1 font-bold text-white hover:bg-indigo-600"
        >
          カテゴリを作成
        </Link>
      </div>

      {errorMessage && (
        <div role="alert" className="mb-4 text-red-500">
          {errorMessage}
        </div>
      )}

      {categories?.length === 0 && (
        <div className="text-gray-500">
          （カテゴリは1個も作成されていません）
        </div>
      )}
      {categories && categories.length > 0 && (
        <ul className="overview-list divide-y divide-slate-300">
          {categories.map((category) => (
            <li
              key={category.id}
              className="flex items-center justify-between gap-4 py-3"
            >
              <span className="min-w-0 flex-1 font-medium">
                {category.name}
              </span>
              <div className="flex shrink-0 items-center gap-2">
                <Link
                  href={`/admin/categories/${category.id}`}
                  className="rounded-md bg-indigo-500 px-3 py-1 text-sm font-bold text-white hover:bg-indigo-600"
                >
                  編集
                </Link>
                <button
                  type="button"
                  onClick={() => handleDelete(category)}
                  disabled={deletingCategoryId !== null}
                  className="rounded-md bg-red-500 px-3 py-1 text-sm font-bold text-white hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {deletingCategoryId === category.id ? "削除中..." : "削除"}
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
