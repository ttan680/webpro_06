"use strict";

const express = require("express");
const app = express();
app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));

let movies = [
  { id: 1, title: "VIVANT", director: "福澤克雄", year: 2026 },
  { id: 2, title: "超かぐや姫", director: "山下清悟", year: 2026 },
  { id: 3, title: "呪怨", director: "清水崇", year: 2003 },
  { id: 4, title: "シャイニング", director: "スタンリー・キューブリック", year: 1980 },
  { id: 5, title: "となりのトトロ", director: "宮崎駿", year: 1988 },
  { id: 6, title: "魔女の宅急便", director: "宮崎駿", year: 1989 },
];

// 余裕があればどこまで見たかを追加すること
app.get("/movies", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('movie', {data: movies} );
});

// Create
app.get("/movies/create", (req, res) => {
  res.redirect('/public/movie_new.html');
});

// 詳細表示
app.get("/movies/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = Number(req.params.number);
  const detail = movies[number];

  if (!detail) {
    return res.status(404).send("指定された作品データが見つかりません");
  }

  res.render('movie_detail', {
    id: number,
    data: detail
  });
});

// Delete
app.get("/movies/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来ならここにDBとのやり取りが入る
  const number = Number(req.params.number);

  if (!movies[number]) {
    return res.status(404).send("削除対象の作品データが見つかりません");
  }

  movies.splice(number, 1);
  res.redirect('/movies');
});

// Create
app.post("/movies", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = movies.length + 1;
  const title = req.body.title;
  const director = req.body.director;
  const year = Number(req.body.year);

  movies.push({ id: id, title: title, director: director, year: year });

  console.log(movies);
  res.redirect('/movies');
});

// Edit
app.get("/movies/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = Number(req.params.number);
  const detail = movies[number];

  // 指定されたデータが存在しない場合のエラーハンドリング
  if (!detail) {
    return res.status(404).send("指定された作品データが見つかりません");
  }

  res.render("movie_edit", { id: number, data: detail });
});

// Update
app.post("/movies/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  const number = Number(req.params.number);

  // 指定されたデータが存在しない場合のエラーハンドリング
  if (!movies[number]) {
    return res.status(404).send("更新対象の作品データが見つかりません");
  }

  movies[number].title = req.body.title;
  movies[number].director = req.body.director;
  movies[number].year = Number(req.body.year);

  console.log(movies);
  res.redirect("/movies");
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));