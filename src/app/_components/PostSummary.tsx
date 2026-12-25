"use client";
import DOMPurify from "isomorphic-dompurify";
import type { ApiPost } from "@/app/_types/Post";
import Link from "next/link";

type Props = {
  post: ApiPost;
};

// 許可するタグ（改行・太字・斜体・下線）
const ALLOWED_TAGS = ["br", "b", "strong", "i", "em", "u"];

const PostSummary: React.FC<Props> = (props) => {
  const { post } = props;

  // post.content をサニタイズ
  const sanitizedContent = DOMPurify.sanitize(post.content, {
    ALLOWED_TAGS,
    ALLOWED_ATTR: [], // 属性はすべて削除
  });
  const formattedCreatedAt = new Intl.DateTimeFormat("ja-JP", {
    dateStyle: "long",
    timeZone: "Asia/Tokyo",
  }).format(new Date(post.createdAt));

  return (
    <div className="space-y-2 border border-slate-400 p-3">
      <div className="flex flex-wrap gap-x-3 text-sm text-slate-600">
        <time dateTime={post.createdAt}>投稿日: {formattedCreatedAt}</time>
        {post.categories.length > 0 && (
          <div>
            カテゴリ:{" "}
            {post.categories.map(({ category }) => category.name).join(", ")}
          </div>
        )}
      </div>
      <Link href={`/posts/${post.id}`}>
        <div className="font-semibold">{post.title}</div>
        {/* サニタイズ済みのHTMLのみをレンダリング */}
        <div
          className="line-clamp-3"
          dangerouslySetInnerHTML={{ __html: sanitizedContent }}
        />
      </Link>
    </div>
  );
};

export default PostSummary;
