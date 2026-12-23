# Webプログラミング レポート

## ソースコード

GitHubリポジトリ：<https://github.com/ttan680/webpro_06>

レポート課題のプログラム：<https://github.com/ttan680/webpro_06/tree/main/report>

---

# 1. 利用者向け仕様書

## 1.1 システムの概要

映画・アニメ記録システムは、作品名、監督、公開年を記録し、作品情報の一覧表示や詳細確認、登録、編集、削除を行うWebアプリケーションである。

本仕様書では、映画・アニメ記録システムを例に、基本的な操作方法を説明する。

## 1.2 一覧画面を表示する

Webブラウザで `http://localhost:8080/movies` にアクセスすると、映画・アニメの一覧画面が表示される。一覧には、ID、作品名、監督、公開年が表示される。作品名をクリックすると、その作品の詳細画面に移動する。

新しい作品を登録するときは、一覧画面の「追加」をクリックする。

<p align="center"><img src="fig/movies_list.webp" alt="映画・アニメ記録システムの一覧画面" width="650"></p>

<p align="center">図1 映画・アニメ記録システムの一覧画面</p>

## 1.3 作品の詳細を確認する

一覧画面で確認したい作品名をクリックすると、作品の詳細画面が表示される。詳細画面では、ID、作品名、監督、公開年を確認できる。

詳細画面には「一覧に戻る」「編集」「削除」のリンクがある。「一覧に戻る」をクリックすると一覧画面へ戻り、「編集」をクリックすると作品情報を変更する画面へ移動する。「削除」をクリックすると、対象の作品が削除されて一覧画面へ戻る。削除前の確認画面は表示されないため、削除する作品を確認してから操作する。

<p align="center"><img src="fig/movies_detail.webp" alt="映画・アニメ記録システムの詳細画面" width="650"></p>

<p align="center">図2 映画・アニメ記録システムの詳細画面</p>

## 1.4 新しい作品を登録する

1. 一覧画面の「追加」をクリックする。
2. 作品名、監督、公開年を入力する。
3. 「登録」をクリックする。
4. 登録処理後、作品一覧画面に戻る。

作品名、監督、公開年はすべて入力する必要がある。公開年は数値で入力する。入力欄の下にある「一覧に戻る」をクリックすると、登録せずに一覧画面へ戻る。

<p align="center"><img src="fig/movies_create.webp" alt="映画・アニメ記録システムの新規登録画面" width="650"></p>

<p align="center">図3 映画・アニメ記録システムの新規登録画面</p>

## 1.5 登録済みの作品を編集する

1. 一覧画面で編集したい作品名をクリックする。
2. 詳細画面の「編集」をクリックする。
3. 表示された入力欄で、作品名、監督、公開年を変更する。
4. 「更新」をクリックする。
5. 更新処理後、作品一覧画面に戻る。

編集画面には、現在登録されている情報があらかじめ入力されている。変更する項目を修正してから「更新」をクリックする。「一覧に戻る」をクリックすると、更新せずに一覧画面へ戻る。

<p align="center"><img src="fig/movies_edit.webp" alt="映画・アニメ記録システムの編集画面" width="650"></p>

<p align="center">図4 映画・アニメ記録システムの編集画面</p>

## 1.6 作品を削除する

1. 一覧画面で削除したい作品名をクリックする。
2. 詳細画面に表示された作品情報を確認する。
3. 「削除」をクリックする。
4. 対象の作品が削除され、作品一覧画面に戻る。

削除操作はクリックするとすぐに実行され、削除確認画面は表示されない。必要な作品を誤って削除しないよう、操作前に作品名を確認する。

## 1.7 操作後に表示される画面

| 操作 | 操作後に表示される画面 |
|---|---|
| 一覧画面で作品名をクリック | 選択した作品の詳細画面 |
| 一覧画面で「追加」をクリック | 新規登録画面 |
| 新規登録画面で「登録」をクリック | 作品一覧画面 |
| 新規登録画面で「一覧に戻る」をクリック | 作品一覧画面 |
| 詳細画面で「編集」をクリック | 編集画面 |
| 編集画面で「更新」をクリック | 作品一覧画面 |
| 編集画面で「一覧に戻る」をクリック | 作品一覧画面 |
| 詳細画面で「削除」をクリック | 作品一覧画面 |
| 詳細画面で「一覧に戻る」をクリック | 作品一覧画面 |

---

# 2. 管理者向け仕様書

## 2.1 システム全体の構成

本システムは、映画・アニメ記録システム、サークルメンバー管理システム、読書記録システムの3つのWebアプリケーションから構成される。各アプリケーションは独立したNode.jsプログラムとして動作し、Expressを用いてHTTPリクエストを処理する。一覧画面、詳細画面、編集画面の生成にはEJSを使用し、新規登録画面はHTMLファイルとして作成している。

各アプリケーションのデータは、それぞれのJavaScriptファイル内で配列として保持する。データベースや外部ファイルへの永続保存は行わない。

## 2.2 各システムの役割

| システム | 管理する情報 | 主な機能 |
|---|---|---|
| 映画・アニメ記録システム | 作品名、監督、公開年 | 作品情報の一覧表示、詳細表示、登録、編集、削除 |
| サークルメンバー管理システム | 学籍番号、氏名、学年、役職・担当、学部・学科 | メンバー情報の一覧表示、詳細表示、登録、編集、削除 |
| 読書記録システム | 書籍名、著者名、出版社、読書状況 | 書籍情報の一覧表示、詳細表示、登録、編集、削除 |

## 2.3 実行環境と使用ライブラリ

各アプリケーションはNode.js上で動作する。Webサーバの構築とURLに対応した処理の振り分けにはExpressを使用し、データを画面に表示するためのテンプレートエンジンにはEJSを使用する。

フォームから送信されたデータは、Expressの `express.urlencoded({ extended: true })` によって解析し、サーバ側で `req.body` から取得する。また、`/public` で始まるURLに対して `public` フォルダ内の静的ファイルを配信する。EJSのテンプレートファイルは各アプリケーションの `views` フォルダに配置する。

## 2.4 サーバの起動方法

各アプリケーションは、対応するJavaScriptファイルを実行して起動する。初めて実行する環境では、Node.jsとnpmを用意し、ExpressとEJSをインストールする。次の操作はリポジトリ内の `report` ディレクトリで行う。

```bash
cd report
npm install express ejs
```

インストール後、利用するシステムに応じて次のいずれかを実行する。

映画・アニメ記録システム：

```bash
node report_movie.js
```

サークルメンバー管理システム：

```bash
node report_member.js
```

読書記録システム：

```bash
node report_book.js
```

起動後、Webブラウザから次のURLにアクセスする。

| システム | 一覧画面のURL |
|---|---|
| 映画・アニメ記録システム | `http://localhost:8080/movies` |
| サークルメンバー管理システム | `http://localhost:8080/members` |
| 読書記録システム | `http://localhost:8080/books` |

3つのJavaScriptファイルはいずれもポート番号8080でサーバを起動する。そのため、同じ環境で3つのサーバを同時に起動することはできない。別のシステムを利用するときは、起動中のサーバを終了してから、別のJavaScriptファイルを実行する。サーバを終了する場合は、起動したターミナルで `Ctrl + C` を入力する。

## 2.5 データの保存と初期化

各システムのデータは、JavaScriptファイル内で定義された配列に保持される。新規登録、編集、削除による変更は、サーバが動作している間はメモリ上の配列に反映されるが、データベースやファイルには保存されない。

そのため、サーバを終了して再起動すると、登録・編集・削除した内容は保持されず、JavaScriptファイルに記述された初期データに戻る。

## 2.6 運用上の注意

- 3つのアプリケーションは同じポート番号8080を使用するため、同時に起動せず、1つずつ利用する。
- データはメモリ上の配列に保持される。サーバを再起動すると初期データに戻るため、変更内容を継続して保存する仕組みはない。
- ログイン機能や利用者ごとのアクセス制御は実装していない。
- 削除操作は詳細画面の「削除」リンクから実行され、確認画面を経由せずに一覧画面へ戻る。誤操作に注意する。
- 新規登録時のIDは配列の要素数に1を加えて設定される。そのため、データを削除した後に新規登録すると、既存データとIDが重複する場合がある。詳細表示、編集、削除の対象指定にはIDではなく配列のインデックスを使用している。

---

# 3. 開発者向け仕様書

## 3.1 共通事項

### 3.1.1 共通の処理構成

3つのシステムは、Expressによるルーティング、EJSによる一覧・詳細・編集画面の生成、HTMLによる新規登録画面、JavaScript配列によるデータ管理という共通構成を持つ。

一覧画面では配列の各要素を順に表示し、作品名、学籍番号、書籍名などのリンクから詳細画面へ移動する。新規登録と更新はHTMLフォームからPOSTで送信する。削除は詳細画面のリンクからGETで実行する。新規登録・更新・削除の処理後は、それぞれの一覧画面へリダイレクトする。

### 3.1.2 IDと配列インデックス

各データオブジェクトには `id` プロパティがあるが、詳細表示・編集・削除・更新の対象を指定するURLの `:number` は、IDではなく配列のインデックスである。配列のインデックスは0から始まり、一覧画面のEJSで各行に対して0から順に設定される。

例えば、初期配列の先頭要素は `id` が1である一方、詳細画面のURLには `/movies/0` のように0が指定される。サーバ側では `Number(req.params.number)` で数値に変換し、その値を配列の添字として使用する。

削除では `splice()` によって要素を取り除くため、削除した位置より後ろの要素は配列内の位置が1つずつ前に移動する。また、新規登録時のIDは配列の長さに1を加えて設定されるため、途中の要素を削除した後に登録すると、既存データとIDが重複する可能性がある。

### 3.1.3 フォームデータの受け取り

各アプリケーションでは `express.urlencoded({ extended: true })` を設定し、POSTリクエストのフォームデータを `req.body` から取得する。URLのパスパラメータは `req.params.number` から取得する。

学年や公開年など数値として扱う項目は、`Number()` によって数値に変換する。フォームの `required`、`type="number"`、`min`、`max` はブラウザ側の入力制約であり、サーバ側で同じ条件を再検証する処理は設けていない。

### 3.1.4 エラー処理

詳細表示、編集画面、更新、削除では、URLで指定された配列インデックスにデータが存在するかを確認する。対象データが存在しない場合は、HTTPステータスコード404とエラーメッセージを返す。対象データが存在する場合は、画面表示または更新・削除の処理を行う。

新規登録処理と更新処理では、受け取った各入力項目の妥当性を確認するサーバ側の検証処理は設けていない。

---

## 3.2 映画・アニメ記録システム

### 3.2.1 システム概要

映画・アニメ記録システムは、映画やアニメの作品名、監督、公開年を管理するWebアプリケーションである。作品情報の一覧表示と詳細表示に加え、新規登録、既存情報の編集、削除を行う。

サーバプログラムは `report_movie.js`、新規登録画面は `public/movie_new.html`、一覧・詳細・編集画面は `views` フォルダ内のEJSファイルで構成される。

### 3.2.2 データ構造

配列名は `movies` であり、各要素は1作品を表すオブジェクトである。

| プロパティ | データ型 | 内容 |
|---|---|---|
| `id` | 数値 | 作品に付与する番号 |
| `title` | 文字列 | 作品名 |
| `director` | 文字列 | 監督名 |
| `year` | 数値 | 公開年 |

初期データは `report_movie.js` 内の `movies` 配列に定義される。新規登録・更新時には、フォームから受け取った `year` を `Number()` で数値に変換する。

### 3.2.3 ページ構造

| ページ・処理 | HTTPメソッド・URL | 表示・入力内容 | 主な操作 |
|---|---|---|---|
| 一覧表示 | GET `/movies` | ID、作品名、監督、公開年 | 作品名をクリックして詳細表示、「追加」から登録画面へ移動 |
| 新規登録画面への遷移 | GET `/movies/create` | 登録画面へのリダイレクト | `/public/movie_new.html` へ移動 |
| 新規登録画面 | GET `/public/movie_new.html` | 作品名、監督、公開年 | 入力して登録、一覧へ戻る |
| 詳細表示 | GET `/movies/:number` | ID、作品名、監督、公開年 | 一覧へ戻る、編集、削除 |
| 編集画面 | GET `/movies/edit/:number` | 現在の作品名、監督、公開年を初期値として表示 | 情報を編集して更新、一覧へ戻る |
| 新規登録処理 | POST `/movies` | 作品名、監督、公開年 | 配列に追加し、一覧へリダイレクト |
| 更新処理 | POST `/movies/update/:number` | 作品名、監督、公開年 | 配列の対象要素を更新し、一覧へリダイレクト |
| 削除処理 | GET `/movies/delete/:number` | 削除対象の配列インデックス | 対象要素を削除し、一覧へリダイレクト |

一覧・詳細・編集画面は、それぞれ `movie.ejs`、`movie_detail.ejs`、`movie_edit.ejs` から生成される。新規登録画面は静的HTMLである。

### 3.2.4 ページ遷移

```mermaid
stateDiagram-v2
    [*] --> List
    state "一覧表示 (/movies)" as List
    state "新規登録画面への遷移 (/movies/create)" as CreateRoute
    state "新規登録画面 (/public/movie_new.html)" as CreateForm
    state "新規登録処理 (POST /movies)" as CreateProcess
    state "詳細表示 (/movies/:number)" as Detail
    state "編集画面 (/movies/edit/:number)" as Edit
    state "更新処理 (POST /movies/update/:number)" as Update
    state "削除処理 (GET /movies/delete/:number)" as Delete

    List --> CreateRoute: 追加
    CreateRoute --> CreateForm: リダイレクト
    CreateForm --> CreateProcess: 登録
    CreateForm --> List: 一覧に戻る
    CreateProcess --> List: リダイレクト
    List --> Detail: 作品名をクリック
    Detail --> List: 一覧に戻る
    Detail --> Edit: 編集
    Edit --> Update: 更新
    Edit --> List: 一覧に戻る
    Update --> List: リダイレクト
    Detail --> Delete: 削除
    Delete --> List: リダイレクト
```

### 3.2.5 HTTPメソッドとリソース名

| HTTPメソッド | リソース名 | 用途 | 主なパラメータ |
|---|---|---|---|
| GET | `/movies` | 一覧表示 | なし |
| GET | `/movies/create` | 新規登録画面へのリダイレクト | なし |
| GET | `/public/movie_new.html` | 新規登録用HTMLの取得 | なし |
| GET | `/movies/:number` | 詳細表示 | `number`：配列インデックス |
| GET | `/movies/edit/:number` | 編集画面表示 | `number`：配列インデックス |
| POST | `/movies` | 新規登録 | `title`、`director`、`year` |
| POST | `/movies/update/:number` | 更新 | `number`、`title`、`director`、`year` |
| GET | `/movies/delete/:number` | 削除 | `number`：配列インデックス |

`:number` はパスパラメータであり、作品オブジェクトの `id` ではなく、`movies` 配列のインデックスを表す。フォームから送信される作品情報はリクエストボディに含まれ、サーバ側では `req.body` から取得する。

### 3.2.6 リソースごとの機能の詳細

| メソッド・URL | 受け取る情報 | サーバ側の処理 | 処理後の応答・遷移 | エラー処理 |
|---|---|---|---|---|
| GET `/movies` | なし | `movies` 配列を `movie.ejs` に渡す | 作品一覧を表示 | 個別のエラー処理なし |
| GET `/movies/create` | なし | 新規登録用HTMLへリダイレクト | `/public/movie_new.html` を表示 | 個別のエラー処理なし |
| GET `/public/movie_new.html` | なし | `public` フォルダ内の静的HTMLを配信 | 新規登録画面を表示 | 静的ファイル配信に従う |
| GET `/movies/:number` | パスパラメータ `number` | `movies[number]` を取得し、`movie_detail.ejs` に渡す | 作品詳細を表示 | 対象データがなければ404 |
| GET `/movies/edit/:number` | パスパラメータ `number` | `movies[number]` を取得し、`movie_edit.ejs` に渡す | 編集画面を表示 | 対象データがなければ404 |
| POST `/movies` | `title`、`director`、`year` | IDを設定し、作品情報を `movies` に追加。`year` は数値に変換 | `/movies` にリダイレクト | サーバ側の項目別入力検証なし |
| POST `/movies/update/:number` | `number`、`title`、`director`、`year` | 対象要素の各プロパティを更新。`year` は数値に変換 | `/movies` にリダイレクト | 対象データがなければ404 |
| GET `/movies/delete/:number` | パスパラメータ `number` | 対象データを確認し、`splice()` で削除 | `/movies` にリダイレクト | 対象データがなければ404 |

### 3.2.7 入力項目の制約

新規登録画面と編集画面では、作品名、監督、公開年のすべてに `required` が設定されている。公開年の入力欄は数値型であるが、最小値や最大値は指定されていない。これらはブラウザ側の入力制約であり、サーバ側で空欄や公開年の範囲を再検証する処理は実装していない。

---

## 3.3 サークルメンバー管理システム

### 3.3.1 システム概要

サークルメンバー管理システムは、サークルに所属するメンバーの学籍番号、氏名、学年、役職・担当、学部・学科を管理するWebアプリケーションである。メンバー情報の一覧表示と詳細表示、新規登録、編集、削除を行う。

サーバプログラムは `report_member.js`、新規登録画面は `public/member_new.html`、一覧・詳細・編集画面は `views` フォルダ内のEJSファイルで構成される。

### 3.3.2 データ構造

配列名は `members` であり、各要素は1人のメンバーを表すオブジェクトである。

| プロパティ | データ型 | 内容 |
|---|---|---|
| `id` | 数値 | メンバーに付与する番号 |
| `student_id` | 文字列 | 学籍番号 |
| `name` | 文字列 | 氏名 |
| `grade` | 数値 | 学年 |
| `role` | 文字列 | 役職・担当 |
| `department` | 文字列 | 学部・学科 |

新規登録・更新時には、フォームから受け取った `grade` を `Number()` で数値に変換する。`role` は空欄でも登録できる。

### 3.3.3 ページ構造

| ページ・処理 | HTTPメソッド・URL | 表示・入力内容 | 主な操作 |
|---|---|---|---|
| 一覧表示 | GET `/members` | 学籍番号、氏名、学年、役職・担当、学部・学科 | 学籍番号をクリックして詳細表示、「追加」から登録画面へ移動 |
| 新規登録画面への遷移 | GET `/members/create` | 登録画面へのリダイレクト | `/public/member_new.html` へ移動 |
| 新規登録画面 | GET `/public/member_new.html` | 学籍番号、氏名、学年、役職・担当、学部・学科 | 入力して登録、一覧へ戻る |
| 詳細表示 | GET `/members/:number` | ID、学籍番号、氏名、学年、役職・担当、学部・学科 | 一覧へ戻る、編集、削除 |
| 編集画面 | GET `/members/edit/:number` | 現在のメンバー情報を初期値として表示 | 情報を編集して更新、一覧へ戻る |
| 新規登録処理 | POST `/members` | 学籍番号、氏名、学年、役職・担当、学部・学科 | 配列に追加し、一覧へリダイレクト |
| 更新処理 | POST `/members/update/:number` | 学籍番号、氏名、学年、役職・担当、学部・学科 | 配列の対象要素を更新し、一覧へリダイレクト |
| 削除処理 | GET `/members/delete/:number` | 削除対象の配列インデックス | 対象要素を削除し、一覧へリダイレクト |

一覧・詳細・編集画面は、それぞれ `member.ejs`、`member_detail.ejs`、`member_edit.ejs` から生成される。新規登録画面は静的HTMLである。一覧画面では学籍番号が詳細画面へのリンクになっている。

### 3.3.4 ページ遷移

```mermaid
stateDiagram-v2
    [*] --> List
    state "一覧表示 (/members)" as List
    state "新規登録画面への遷移 (/members/create)" as CreateRoute
    state "新規登録画面 (/public/member_new.html)" as CreateForm
    state "新規登録処理 (POST /members)" as CreateProcess
    state "詳細表示 (/members/:number)" as Detail
    state "編集画面 (/members/edit/:number)" as Edit
    state "更新処理 (POST /members/update/:number)" as Update
    state "削除処理 (GET /members/delete/:number)" as Delete

    List --> CreateRoute: 追加
    CreateRoute --> CreateForm: リダイレクト
    CreateForm --> CreateProcess: 登録
    CreateForm --> List: 一覧に戻る
    CreateProcess --> List: リダイレクト
    List --> Detail: 学籍番号をクリック
    Detail --> List: 一覧に戻る
    Detail --> Edit: 編集
    Edit --> Update: 更新
    Edit --> List: 一覧に戻る
    Update --> List: リダイレクト
    Detail --> Delete: 削除
    Delete --> List: リダイレクト
```

### 3.3.5 HTTPメソッドとリソース名

| HTTPメソッド | リソース名 | 用途 | 主なパラメータ |
|---|---|---|---|
| GET | `/members` | 一覧表示 | なし |
| GET | `/members/create` | 新規登録画面へのリダイレクト | なし |
| GET | `/public/member_new.html` | 新規登録用HTMLの取得 | なし |
| GET | `/members/:number` | 詳細表示 | `number`：配列インデックス |
| GET | `/members/edit/:number` | 編集画面表示 | `number`：配列インデックス |
| POST | `/members` | 新規登録 | `student_id`、`name`、`grade`、`role`、`department` |
| POST | `/members/update/:number` | 更新 | `number` と各メンバー項目 |
| GET | `/members/delete/:number` | 削除 | `number`：配列インデックス |

`:number` はパスパラメータであり、メンバーオブジェクトの `id` ではなく、`members` 配列のインデックスを表す。フォームから送信されるメンバー情報はリクエストボディに含まれる。

### 3.3.6 リソースごとの機能の詳細

| メソッド・URL | 受け取る情報 | サーバ側の処理 | 処理後の応答・遷移 | エラー処理 |
|---|---|---|---|---|
| GET `/members` | なし | `members` 配列を `member.ejs` に渡す | メンバー一覧を表示 | 個別のエラー処理なし |
| GET `/members/create` | なし | 新規登録用HTMLへリダイレクト | `/public/member_new.html` を表示 | 個別のエラー処理なし |
| GET `/public/member_new.html` | なし | `public` フォルダ内の静的HTMLを配信 | 新規登録画面を表示 | 静的ファイル配信に従う |
| GET `/members/:number` | パスパラメータ `number` | `members[number]` を取得し、`member_detail.ejs` に渡す | メンバー詳細を表示 | 対象データがなければ404 |
| GET `/members/edit/:number` | パスパラメータ `number` | `members[number]` を取得し、`member_edit.ejs` に渡す | 編集画面を表示 | 対象データがなければ404 |
| POST `/members` | `student_id`、`name`、`grade`、`role`、`department` | 新しいオブジェクトを `members` に追加。`grade` は数値に変換 | `/members` にリダイレクト | サーバ側の項目別入力検証なし |
| POST `/members/update/:number` | `number` と各メンバー項目 | 対象要素の各プロパティを更新。`grade` は数値に変換 | `/members` にリダイレクト | 対象データがなければ404 |
| GET `/members/delete/:number` | パスパラメータ `number` | 対象データを確認し、`splice()` で削除 | `/members` にリダイレクト | 対象データがなければ404 |

### 3.3.7 入力項目の制約

新規登録画面と編集画面では、学籍番号、氏名、学年、学部・学科に `required` が設定されている。一方、役職・担当は任意入力であり、空欄でも送信できる。学年の入力欄は数値型で、`min="1"` と `max="4"` が指定されている。

これらはブラウザ側の入力制約である。サーバ側では、学籍番号や氏名が空欄でないこと、学年が1から4の範囲内であることなどを再検証する処理は実装していない。

---

## 3.4 読書記録システム

### 3.4.1 システム概要

読書記録システムは、書籍名、著者名、出版社、読書状況を管理するWebアプリケーションである。書籍情報の一覧表示と詳細表示に加え、新規登録、編集、削除を行う。

サーバプログラムは `report_book.js`、新規登録画面は `public/books_new.html`、一覧・詳細・編集画面は `views` フォルダ内のEJSファイルで構成される。

### 3.4.2 データ構造

配列名は `books` であり、各要素は1冊の書籍を表すオブジェクトである。

| プロパティ | データ型 | 内容 |
|---|---|---|
| `id` | 数値 | 書籍に付与する番号 |
| `title` | 文字列 | 書籍名 |
| `author` | 文字列 | 著者名 |
| `publisher` | 文字列 | 出版社 |
| `status` | 文字列 | 読書状況 |

新規登録画面では、読書状況の入力例として「未読・読書中・読了など」がplaceholderで示されている。ただし、入力形式は選択式ではなくテキスト入力である。

### 3.4.3 ページ構造

| ページ・処理 | HTTPメソッド・URL | 表示・入力内容 | 主な操作 |
|---|---|---|---|
| 一覧表示 | GET `/books` | ID、書籍名、著者名、出版社、読書状況 | 書籍名をクリックして詳細表示、「追加」から登録画面へ移動 |
| 新規登録画面への遷移 | GET `/books/create` | 登録画面へのリダイレクト | `/public/books_new.html` へ移動 |
| 新規登録画面 | GET `/public/books_new.html` | 書籍名、著者名、出版社、読書状況 | 入力して登録、一覧へ戻る |
| 詳細表示 | GET `/books/:number` | ID、書籍名、著者名、出版社、読書状況 | 一覧へ戻る、編集、削除 |
| 編集画面 | GET `/books/edit/:number` | 現在の書籍情報を初期値として表示 | 情報を編集して更新、一覧へ戻る |
| 新規登録処理 | POST `/books` | 書籍名、著者名、出版社、読書状況 | 配列に追加し、一覧へリダイレクト |
| 更新処理 | POST `/books/update/:number` | 書籍名、著者名、出版社、読書状況 | 配列の対象要素を更新し、一覧へリダイレクト |
| 削除処理 | GET `/books/delete/:number` | 削除対象の配列インデックス | 対象要素を削除し、一覧へリダイレクト |

一覧・詳細・編集画面は、それぞれ `books.ejs`、`books_detail.ejs`、`books_edit.ejs` から生成される。新規登録画面は静的HTMLである。

### 3.4.4 ページ遷移

```mermaid
stateDiagram-v2
    [*] --> List
    state "一覧表示 (/books)" as List
    state "新規登録画面への遷移 (/books/create)" as CreateRoute
    state "新規登録画面 (/public/books_new.html)" as CreateForm
    state "新規登録処理 (POST /books)" as CreateProcess
    state "詳細表示 (/books/:number)" as Detail
    state "編集画面 (/books/edit/:number)" as Edit
    state "更新処理 (POST /books/update/:number)" as Update
    state "削除処理 (GET /books/delete/:number)" as Delete

    List --> CreateRoute: 追加
    CreateRoute --> CreateForm: リダイレクト
    CreateForm --> CreateProcess: 登録
    CreateForm --> List: 一覧に戻る
    CreateProcess --> List: リダイレクト
    List --> Detail: 書籍名をクリック
    Detail --> List: 一覧に戻る
    Detail --> Edit: 編集
    Edit --> Update: 更新
    Edit --> List: 一覧に戻る
    Update --> List: リダイレクト
    Detail --> Delete: 削除
    Delete --> List: リダイレクト
```

### 3.4.5 HTTPメソッドとリソース名

| HTTPメソッド | リソース名 | 用途 | 主なパラメータ |
|---|---|---|---|
| GET | `/books` | 一覧表示 | なし |
| GET | `/books/create` | 新規登録画面へのリダイレクト | なし |
| GET | `/public/books_new.html` | 新規登録用HTMLの取得 | なし |
| GET | `/books/:number` | 詳細表示 | `number`：配列インデックス |
| GET | `/books/edit/:number` | 編集画面表示 | `number`：配列インデックス |
| POST | `/books` | 新規登録 | `title`、`author`、`publisher`、`status` |
| POST | `/books/update/:number` | 更新 | `number` と各書籍項目 |
| GET | `/books/delete/:number` | 削除 | `number`：配列インデックス |

`:number` はパスパラメータであり、書籍オブジェクトの `id` ではなく、`books` 配列のインデックスを表す。フォームから送信される書籍情報はリクエストボディに含まれる。

### 3.4.6 リソースごとの機能の詳細

| メソッド・URL | 受け取る情報 | サーバ側の処理 | 処理後の応答・遷移 | エラー処理 |
|---|---|---|---|---|
| GET `/books` | なし | `books` 配列を `books.ejs` に渡す | 書籍一覧を表示 | 個別のエラー処理なし |
| GET `/books/create` | なし | 新規登録用HTMLへリダイレクト | `/public/books_new.html` を表示 | 個別のエラー処理なし |
| GET `/public/books_new.html` | なし | `public` フォルダ内の静的HTMLを配信 | 新規登録画面を表示 | 静的ファイル配信に従う |
| GET `/books/:number` | パスパラメータ `number` | `books[number]` を取得し、`books_detail.ejs` に渡す | 書籍詳細を表示 | 対象データがなければ404 |
| GET `/books/edit/:number` | パスパラメータ `number` | `books[number]` を取得し、`books_edit.ejs` に渡す | 編集画面を表示 | 対象データがなければ404 |
| POST `/books` | `title`、`author`、`publisher`、`status` | IDを設定し、書籍情報を `books` に追加 | `/books` にリダイレクト | サーバ側の項目別入力検証なし |
| POST `/books/update/:number` | `number` と書籍項目 | 対象要素の `title`、`author`、`publisher`、`status` を更新 | `/books` にリダイレクト | 対象データがなければ404 |
| GET `/books/delete/:number` | パスパラメータ `number` | 対象データを確認し、`splice()` で削除 | `/books` にリダイレクト | 対象データがなければ404 |

### 3.4.7 入力項目の制約

新規登録画面と編集画面では、書籍名、著者名、出版社、読書状況のすべてに `required` が設定されている。読書状況はテキスト入力であり、placeholderには入力例が示されているが、選択肢を限定する制約はない。これらはブラウザ側の入力制約であり、サーバ側で空欄や読書状況の値を再検証する処理は実装していない。
