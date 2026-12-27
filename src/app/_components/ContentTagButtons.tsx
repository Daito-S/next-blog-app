"use client";

import type { RefObject } from "react";

type ContentTag = "b" | "strong" | "i" | "em" | "u";

type Props = {
  textareaRef: RefObject<HTMLTextAreaElement | null>;
  value: string;
  onChange: (value: string) => void;
};

const ContentTagButtons: React.FC<Props> = ({
  textareaRef,
  value,
  onChange,
}) => {
  // タグ挿入
  // <br>は文字列を挟まないため別処理
  const insertTag = (tag?: ContentTag) => { // 引数がない場合は改行タグを挿入する
    const textarea = textareaRef.current;
    if (!textarea) return;

    // 現在のカーソル位置や選択範囲を取得
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = value.slice(start, end);

    // 改行タグ(br)
    if (!tag) {
      const nextValue = value.slice(0, start) + "<br>" + value.slice(end);
      onChange(nextValue);

      requestAnimationFrame(() => {
        textarea.focus();
        textarea.setSelectionRange(start + 4, start + 4); // カーソル移動
      });
      return;
    }

    // 強調タグ(b, strong, i, em, u)
    const openingTag = `<${tag}>`;
    const closingTag = `</${tag}>`;
    const nextValue =
      value.slice(0, start) +
      openingTag +
      selectedText +
      closingTag +
      value.slice(end);
    onChange(nextValue);

    // カーソル位置を調整してフォーカスを戻す
    requestAnimationFrame(() => {
      textarea.focus();
      if (selectedText) {
        textarea.setSelectionRange(
          start + openingTag.length,
          start + openingTag.length + selectedText.length,
        );
      } else {
        const cursorPosition = start + openingTag.length;
        textarea.setSelectionRange(cursorPosition, cursorPosition);
      }
    });
  };

  return (
    <div className="flex flex-wrap gap-2 pt-1">
      {/* br */}
      <button
        type="button"
        onClick={() => insertTag()}
        className="rounded border border-slate-400 px-2 py-1 text-sm hover:bg-slate-100"
      >
        {/* &lt;が< &gt;が> */}
        &lt;br&gt;
      </button>
      {/* 強調タグ */}
      {(["b", "strong", "i", "em", "u"] as const).map((tag) => (
        <button
          key={tag}
          type="button"
          onClick={() => insertTag(tag)}
          className="rounded border border-slate-400 px-2 py-1 text-sm hover:bg-slate-100"
        >
          &lt;{tag}&gt;
        </button>
      ))}
    </div>
  );
};

export default ContentTagButtons;
