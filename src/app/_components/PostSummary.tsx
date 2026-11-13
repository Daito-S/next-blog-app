"use client";
import DOMPurify from "isomorphic-dompurify";
import type { Post } from "@/app/_types/Post";

type Props = {
  post: Post;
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

  return (
    <div className="space-y-2 border border-slate-400 p-3">
      <div className="font-semibold">{post.title}</div>
      {/* サニタイズ済みのHTMLのみをレンダリング */}
      <div dangerouslySetInnerHTML={{ __html: sanitizedContent }} />
    </div>
  );
};

export default PostSummary;
