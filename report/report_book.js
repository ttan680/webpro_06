
"use strict";

const express = require("express");
const app = express();
app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));

let books = [
  { id: 1, title: "三体", author: "劉慈欣", publisher: "早川書房", status: "読了" },
  { id: 2, title: "宇宙のスカイラーク", author: "E・E・スミス", publisher: "東京創元社", status: "読書中" },
  { id: 3, title: "星を継ぐもの", author: "ジェイムズ・P・ホーガン", publisher: "東京創元社", status: "未読" },
  { id: 4, title: "夏への扉", author: "ロバート・A・ハインライン", publisher: "早川書房", status: "読了" },
  { id: 5, title: "プロジェクト・ヘイル・メアリー", author: "アンディ・ウィアー", publisher: "早川書房", status: "読書中" },
  { id: 6, title: "ニューロマンサー", author: "ウィリアム・ギブスン", publisher: "早川書房", status: "未読" },
];


// 一覧表示
app.get("/books", (req, res) => {
  res.render('books', { data: books });
});

// 新規登録フォーム表示
app.get("/books/create", (req, res) => {
  res.redirect('/public/books_new.html');
});

// 詳細表示
app.get("/books/:number", (req, res) => {
  const number = Number(req.params.number);
  const detail = books[number];

  if (!detail) {
    return res.status(404).send("指定された書籍データが見つかりません");
  }

  res.render('books_detail', {
    id: number,
    data: detail
  });
});

// 削除処理
app.get("/books/delete/:number", (req, res) => {
  const number = Number(req.params.number);

  if (!books[number]) {
    return res.status(404).send("削除対象の書籍データが見つかりません");
  }

  books.splice(number, 1);
  res.redirect('/books');
});

// 新規登録処理
app.post("/books", (req, res) => {
  const id = books.length + 1;
  const title = req.body.title;
  const author = req.body.author;
  const publisher = req.body.publisher;
  const status = req.body.status;

  books.push({ id: id, title: title, author: author, publisher: publisher, status: status });

  console.log(books);
  res.redirect('/books');
});

// 編集フォーム表示
app.get("/books/edit/:number", (req, res) => {
  const number = Number(req.params.number);
  const detail = books[number];

  if (!detail) {
    return res.status(404).send("指定された書籍データが見つかりません");
  }

  res.render("books_edit", { id: number, data: detail });
});

// 更新処理
app.post("/books/update/:number", (req, res) => {
  const number = Number(req.params.number);

  if (!books[number]) {
    return res.status(404).send("更新対象の書籍データが見つかりません");
  }

  books[number].title = req.body.title;
  books[number].author = req.body.author;
  books[number].publisher = req.body.publisher;
  books[number].status = req.body.status;

  console.log(books);
  res.redirect("/books");
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
