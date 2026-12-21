# 開発者向け仕様書
## 1. 映画・アニメ記録システム
### 1-1. システム概要
映画やアニメの作品情報を登録・管理するWebアプリケーションである．作品名，監督，公開年などの情報を保存し，一覧表示，詳細表示，新規登録，編集，削除を行う．
### 1-2. データ構造

| 項目名 | 型 | 内容 |
|---|---|---|
| `id` | 数値 | 作品ID |
| `title` | 文字列 | 作品名 |
| `director` | 文字列 | 監督 |
| `year` | 数値 | 公開年 |

### 1-3. ページ構造

| ページ | 表示・入力する内容 | 主な操作 |
|---|---|---|
| 一覧ページ（`/movie`） | 登録されている作品の作品名、監督、公開年を一覧表示する。 | 各作品の詳細表示、新規登録ページへの移動 |
| 詳細ページ（`/movie/:number`） | 選択した作品のID、å作品名、監督、公開年を表示する。 | 一覧ページへ戻る、編集ページへ移動する、作品を削除する |
| 新規登録ページ（`/movie/create`） | 作品名、監督、公開年の入力欄を表示する。 | 入力した作品情報の登録、一覧ページへ戻る |
| 編集ページ（`/movie/edit/:number`） | 選択した作品の作品名、監督、公開年を現在の値を初期値として表示する。 | 入力内容の更新、一覧ページへ戻る |

### 1-4. ページ遷移
```mermaid
stateDiagram-v2
    [*] --> list : 一覧表示
    list : 一覧表示F (/movie)
    detail : 詳細表示 (/movie/：number)
    edit : 編集 (/movie/edit/：number)
    update : 更新処理 (POST /movie/update/：number)
    create : 新規登録 (/movie/create)
    store : 新規登録処理 (POST /movie)
    delete : 削除処理 (/movie/delete/：number)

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

### 1-5. HTTPメソッドとリソース名

| 機能 | 表示・フォーム (Method / URL) | 実際の処理 (Method / URL) |
|---|---|---|
| 一覧 | `GET /movie` | - |
| 新規登録 | `GET /movie/create` | `POST /movie` |
| 詳細表示 | `GET /movie/:number` | - |
| 削除 | （詳細画面に削除リンクを配置） | `GET /movie/delete/:number` |
| 編集・更新 | `GET /movie/edit/:number` | `POST /movie/update/:number` |

### 1-6. リソースごとの機能の詳細

| Method / URL | 処理内容 | 処理後の遷移 |
|---|---|---|
| `GET /movie` | `works` 配列に保存されている作品を取得し、一覧ページに表示する。 | 一覧ページを表示する。 |
| `GET /movie/create` | 作品の新規登録フォームを表示する。 | 新規登録ページを表示する。 |
| `POST /movie` | フォームから作品名、監督、公開年を受け取り、新しい作品データを `works` 配列に追加する。 | `/movie` へリダイレクトする。 |
| `GET /movie/:number` | URLパラメータで指定された位置の作品データを取得し、詳細ページに表示する。 | 詳細ページを表示する。 |
| `GET /movie/edit/:number` | 指定された作品データを取得し、現在の値を入力欄に設定した編集フォームを表示する。 | 編集ページを表示する。 |
| `POST /movie/update/:number` | 指定された作品データについて、フォームから受け取った作品名、監督、公開年に更新する。 | `/movie` へリダイレクトする。 |
| `GET /movie/delete/:number` | URLパラメータで指定された作品データを `works` 配列から削除する。 | `/movie` へリダイレクトする。 |

---

## サークルメンバー管理システム

### 2-1. システム概要
サークルメンバーの情報を登録・管理するWebアプリケーションである．学籍番号，学年，役職・担当などの情報を保存し，一覧表示，詳細表示，新規登録，編集，削除を行う．
### 2-2. データ構造

| 項目名 | 型 | 内容 |
|---|---|---|
| `id` | 数値 | メンバーID |
| `student_id` | 文字列 | 学籍番号 |
| `name` | 文字列 | 氏名 |
| `grade` | 数値 | 学年 |
| `role` | 文字列 | 役職・担当（部長，会計，一般など） |
| `department` | 文字列 | 学部・学科 |

### 2-3. ページ構造

| ページ | 表示・入力する内容 | 主な操作 |
|---|---|---|
| 一覧ページ（`/members`） | 登録されているメンバーの学籍番号、氏名、学年、役職・担当，学部・学科を一覧表示する。 | 各メンバーの詳細表示、新規登録ページへの移動 |
| 詳細ページ（`/members/:number`） | 選択したメンバーのID、学籍番号、氏名、学年、役職・担当、学部・学科を表示する。 | 一覧ページへ戻る、編集ページへ移動する、メンバーを削除する |
| 新規登録ページ（`/members/create`） | 学籍番号、氏名、学年、役職・担当、学部・学科の入力欄を表示する。 | 入力したメンバー情報の登録、一覧ページへ戻る |
| 編集ページ（`/members/edit/:number`） | 選択したメンバーの各項目を現在の値を初期値として表示する。 | 入力内容の更新、一覧ページへ戻る |

### 2-4. ページ遷移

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

### 2-5. HTTPメソッドとリソース名

| 機能 | 表示・フォーム (Method / URL) | 実際の処理 (Method / URL) |
|---|---|---|
| 一覧 | `GET /members` | - |
| 新規登録 | `GET /members/create` | `POST /members` |
| 詳細表示 | `GET /members/:number` | - |
| 削除 | （詳細画面に削除リンクを配置） | `GET /members/delete/:number` |
| 編集・更新 | `GET /members/edit/:number` | `POST /members/update/:number` |

### 2-6. リソースごとの機能の詳細

| Method / URL | 処理内容 | 処理後の遷移 |
|---|---|---|
| `GET /members` | `members` 配列に保存されているメンバーを取得し、一覧ページに表示する。 | 一覧ページを表示する。 |
| `GET /members/create` | メンバーの新規登録フォームを表示する。 | 新規登録ページを表示する。 |
| `POST /members` | フォームから学籍番号、氏名、学年、役職・担当、学部・学科を受け取り、新しいメンバーデータを `members` 配列に追加する。 | `/members` へリダイレクトする。 |
| `GET /members/:number` | URLパラメータで指定された位置のメンバーデータを取得し、詳細ページに表示する。 | 詳細ページを表示する。 |
| `GET /members/edit/:number` | 指定されたメンバーデータを取得し、現在の値を入力欄に設定した編集フォームを表示する。 | 編集ページを表示する。 |
| `POST /members/update/:number` | 指定されたメンバーデータについて、フォームから受け取った各項目の値に更新する。 | `/members` へリダイレクトする。 |
| `GET /members/delete/:number` | URLパラメータで指定されたメンバーデータを `members` 配列から削除する。 | `/members` へリダイレクトする。 |

---

## 読書記録システム
### 3-1. システム概要

読書の記録を登録・管理するWebアプリケーションである．書籍名，著者名，出版社，読書状況などの情報を保存し，一覧表示，詳細表示，新規登録，編集，削除を行う．

### 3-2. データ構造

| 項目名 | 型 | 内容 |
|---|---|---|
| `id` | 数値 | 書籍ID |
| `title` | 文字列 | 書籍名 |
| `author` | 文字列 | 著者名 |
| `publisher` | 文字列 | 出版社 |
| `status` | 文字列 | 読書状況（未読・読書中・読了など） |

### 3-3. ページ構造

| ページ | 表示・入力する内容 | 主な操作 |
|---|---|---|
| 一覧ページ（`/books`） | 登録されている書籍の書籍名、著者名、出版社、読書状況を一覧表示する。 | 各書籍の詳細表示、新規登録ページへの移動 |
| 詳細ページ（`/books/:number`） | 選択した書籍のID、書籍名、著者名、出版社、読書状況を表示する。 | 一覧ページへ戻る、編集ページへ移動する、書籍を削除する |
| 新規登録ページ（`/books/create`） | 書籍名、著者名、出版社、読書状況の入力欄を表示する。 | 入力した書籍情報の登録、一覧ページへ戻る |
| 編集ページ（`/books/edit/:number`） | 選択した書籍の各項目を現在の値を初期値として表示する。 | 入力内容の更新、一覧ページへ戻る |

### 3-4. ページ遷移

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

### 3-5. HTTPメソッドとリソース名

| 機能 | 表示・フォーム (Method / URL) | 実際の処理 (Method / URL) |
|---|---|---|
| 一覧 | `GET /books` | - |
| 新規登録 | `GET /books/create` | `POST /books` |
| 詳細表示 | `GET /books/:number` | - |
| 削除 | （詳細画面に削除リンクを配置） | `GET /books/delete/:number` |
| 編集・更新 | `GET /books/edit/:number` | `POST /books/update/:number` |

### 3-6. リソースごとの機能の詳細

| Method / URL | 処理内容 | 処理後の遷移 |
|---|---|---|
| `GET /books` | `books` 配列に保存されている書籍を取得し、一覧ページに表示する。 | 一覧ページを表示する。 |
| `GET /books/create` | 書籍の新規登録フォームを表示する。 | 新規登録ページを表示する。 |
| `POST /books` | フォームから書籍名、著者名、出版社、読書状況を受け取り、新しい書籍データを `books` 配列に追加する。 | `/books` へリダイレクトする。 |
| `GET /books/:number` | URLパラメータで指定された位置の書籍データを取得し、詳細ページに表示する。 | 詳細ページを表示する。 |
| `GET /books/edit/:number` | 指定された書籍データを取得し、現在の値を入力欄に設定した編集フォームを表示する。 | 編集ページを表示する。 |
| `POST /books/update/:number` | 指定された書籍データについて、フォームから受け取った書籍名、著者名、出版社、読書状況に更新する。 | `/books` へリダイレクトする。 |
| `GET /books/delete/:number` | URLパラメータで指定された書籍データを `books` 配列から削除する。 | `/books` へリダイレクトする。 |

---
