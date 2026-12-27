"use client";

const Page: React.FC = () => {
  return (
    <main className="pb-10">
      <div className="mb-6 border-b border-slate-200 pb-3 text-2xl font-bold text-slate-800">
        About
      </div>
      <div className="mx-auto w-full space-y-5 md:w-4/5">
        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm md:p-6">
          <h1 className="mb-4 text-xl font-bold text-slate-800">運営者</h1>
          <p className="mb-2 text-slate-700">
            <span className="font-semibold text-slate-900">名前：</span>
            Daito-S
          </p>
          <p className="leading-7 text-slate-700">
            <span className="font-semibold text-slate-900">自己紹介：</span>
            高専の情報系学科3年生(制作当時)です。
            Next.jsの学習のためこのブログアプリを制作しました。
          </p>
        </section>

        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm md:p-6">
          <h1 className="mb-4 text-xl font-bold text-slate-800">
            このブログについて
          </h1>
          <p className="mb-4">
            <a
              href="https://github.com/Daito-S/next-blog-app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-md bg-slate-800 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
            >
              Githubリポジトリはこちら
            </a>
          </p>
          <p className="leading-7 text-slate-700">
            このブログは、Next.js 13 の App Router を使って作成されたブログです。
            <br />
            投稿記事の作成・編集・削除やカテゴリの作成・編集・削除などの管理者用機能も備えています。
            <br />
            管理者としてログインすることで、管理者用機能を利用することができ、管理者用のページは背景色が変わります。
            <br />
            投稿記事の本文はMarkdown形式で記事を記述することができます。
            また、改行や太文字などはボタンを押すことで簡単に挿入することができます。
            <br />
            投稿記事の本文に画像を挿入することもできます。画像はURLで指定する必要があります。
            <br />
            投稿記事の本文にコードを挿入することもできます。コードはコードブロックとして表示されます。
          </p>
        </section>
      </div>
    </main>
  );
};

export default Page;
