# Next Blog App

## 概要

React と Next.js を用いたブログアプリケーションです．<br>
投稿記事の作成・編集・削除やカテゴリの作成・編集・削除が可能で，管理者アカウントでのログインなども可能です．<br>
また，投稿記事の一覧表示や記事詳細の表示も可能です．

## 主な機能

### 投稿記事一覧・記事詳細の表示

投稿された投稿記事を見ることができ，記事をクリックすると記事詳細ページに遷移します．<br>
ヘッダーのアプリ名をクリックするとこのページに戻ります．

<img src="img/overview_posts.png" alt="投稿記事一覧・記事詳細の表示" width="600">

### ログイン

管理者アカウントでログインすることで，記事の作成・編集・削除やカテゴリの作成・編集・削除が可能になります．<br>
見分けられるようにするため，管理者用画面は背景色などが変わります．

<img src="img/login.png" alt="ログイン" width="350">
<img src="img/admin.png" alt="管理者画面" width="350">

### 投稿記事の作成・編集・削除

タイトルや本文，カバー画像，カテゴリを指定して記事を作成できます．<br>
記事の編集では，タイトルや本文，カバー画像，カテゴリの変更や削除が可能です．<br>
本文はHTML形式で記述でき，`<br>`や`<strong>`などのタグがワンボタンで使えるようになっています．

<img src="img/create_post.png" alt="記事の作成" width="350">
<img src="img/edit_post.png" alt="記事の編集" width="350">

### カテゴリの作成・編集・削除

記事と同じようにカテゴリの作成・編集・削除が可能です．<br>

<img src="img/category.png" alt="カテゴリの管理" width="600">

## 使用技術

### フロントエンド

- Next.js（App Router）
- React
- TypeScript
- Tailwind CSS
- Font Awesome
- isomorphic-dompurify

### バックエンド・データ

- Next.js Route Handlers
- Prisma
- PostgreSQL
- Supabase Authentication

## 開発期間

2026年10月30日 - 2026年12月27日
