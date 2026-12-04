# ページ遷移図およびシステム設計書（やってみよう2）

授業スライド（第10回 p.14, p.18, p.25, p.26）の仕様に基づき、**リソース名とページ遷移を統一**し、**削除機能（Delete）**を組み込んだ3システムの設計書です。

---

## 1. 映画・アニメ記録システム（`/works`）

#### ページ遷移図

```mermaid
stateDiagram-v2
    [*] --> list : 一覧表示
    list : 一覧表示 (/works)
    detail : 詳細表示 (/works/：number)
    edit : 編集 (/works/edit/：number)
    update : 更新処理 (POST /works/update/：number)
    create : 新規登録 (/works/create)
    store : 新規登録処理 (POST /works)
    delete : 削除処理 (/works/delete/：number)

    list --> detail : 作品を選択
    detail --> list : 一覧に戻る
    detail --> edit : 編集
    edit --> list : 一覧に戻る
    edit --> update : 更新実行
    update --> list : リダイレクト

    list --> create : 追加
    create --> list : 一覧に戻る
    create --> store : 登録実行
    store --> list : リダイレクト

    detail --> delete : 削除
    delete --> list : リダイレクト
```

※Mermaidの構文エラー（コロン衝突）を避けるため、状態の説明文内では全角コロン（`：`）を使用しています。実装時のURLパラメータは半角（`:number`）です。

#### ルーティング・機能一覧

| 機能 | 表示・フォーム (Method / URL) | 実際の処理 (Method / URL) |
|---|---|---|
| 一覧 | `GET /works` | - |
| 新規登録 | `GET /works/create` | `POST /works` |
| 詳細表示 | `GET /works/:number` | - |
| 削除 | （詳細画面に削除リンクを配置） | `GET /works/delete/:number` |
| 編集・更新 | `GET /works/edit/:number` | `POST /works/update/:number` |

### スキーマ

| 項目名 | 型 | 内容 |
|---|---|---|
| `id` | 数値 | 作品ID |
| `title` | 文字列 | 作品名 |
| `director` | 文字列 | 監督 |
| `year` | 数値 | 公開年 |

---

## 2. サークルメンバー管理システム（`/members`）

### ページ遷移図

```mermaid
stateDiagram-v2
    [*] --> list : 一覧表示
    list : 一覧表示 (/members)
    detail : 詳細表示 (/members/：number)
    edit : 編集 (/members/edit/：number)
    update : 更新処理 (POST /members/update/：number)
    create : 新規登録 (/members/create)
    store : 新規登録処理 (POST /members)
    delete : 削除処理 (/members/delete/：number)

    list --> detail : メンバーを選択
    detail --> list : 一覧に戻る
    detail --> edit : 編集
    edit --> list : 一覧に戻る
    edit --> update : 更新実行
    update --> list : リダイレクト

    list --> create : 追加
    create --> list : 一覧に戻る
    create --> store : 登録実行
    store --> list : リダイレクト

    detail --> delete : 削除
    delete --> list : リダイレクト
```

### ルーティング・機能一覧

| 機能 | 表示・フォーム (Method / URL) | 実際の処理 (Method / URL) |
|---|---|---|
| 一覧 | `GET /members` | - |
| 新規登録 | `GET /members/create` | `POST /members` |
| 詳細表示 | `GET /members/:number` | - |
| 削除 | （詳細画面に削除リンクを配置） | `GET /members/delete/:number` |
| 編集・更新 | `GET /members/edit/:number` | `POST /members/update/:number` |

### スキーマ

| 項目名 | 型 | 内容 |
|---|---|---|
| `id` | 数値 | メンバーID |
| `student_id` | 文字列 | 学籍番号 |
| `name` | 文字列 | 氏名 |
| `grade` | 数値 | 学年 |
| `role` | 文字列 | 役職・担当（部長、会計、一般など） |
| `department` | 文字列 | 学部・学科 |

---

## 3. 読書記録システム（`/books`）

### ページ遷移図

```mermaid
stateDiagram-v2
    [*] --> list : 一覧表示
    list : 一覧表示 (/books)
    detail : 詳細表示 (/books/：number)
    edit : 編集 (/books/edit/：number)
    update : 更新処理 (POST /books/update/：number)
    create : 新規登録 (/books/create)
    store : 新規登録処理 (POST /books)
    delete : 削除処理 (/books/delete/：number)

    list --> detail : 書籍を選択
    detail --> list : 一覧に戻る
    detail --> edit : 編集
    edit --> list : 一覧に戻る
    edit --> update : 更新実行
    update --> list : リダイレクト

    list --> create : 追加
    create --> list : 一覧に戻る
    create --> store : 登録実行
    store --> list : リダイレクト

    detail --> delete : 削除
    delete --> list : リダイレクト
```

### ルーティング・機能一覧

| 機能 | 表示・フォーム (Method / URL) | 実際の処理 (Method / URL) |
|---|---|---|
| 一覧 | `GET /books` | - |
| 新規登録 | `GET /books/create` | `POST /books` |
| 詳細表示 | `GET /books/:number` | - |
| 削除 | （詳細画面に削除リンクを配置） | `GET /books/delete/:number` |
| 編集・更新 | `GET /books/edit/:number` | `POST /books/update/:number` |

### スキーマ

| 項目名 | 型 | 内容 |
|---|---|---|
| `id` | 数値 | 書籍ID |
| `title` | 文字列 | 書籍名 |
| `author` | 文字列 | 著者名 |
| `publisher` | 文字列 | 出版社 |
| `status` | 文字列 | 読書状況（未読・読書中・読了など） |
