
"use strict";

const express = require("express");
const app = express();
app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));

let movie = [
  { id: 1, title: "VIVANT", director: "福澤克雄", year: 2026 },
  { id: 2, title: "超かぐや姫", director: "山下清悟", year: 2026 },
  { id: 3, title: "呪怨", director: "清水崇", year: 2003 },
  { id: 4, title: "シャイニング", director: "スタンリー・キューブリック", year: 1980 },
  { id: 5, title: "となりのトトロ", director: "宮崎駿", year: 1988 },
  { id: 6, title: "魔女の宅急便", director: "宮崎駿", year: 1989 },
];

// 余裕があればどこまで見たかを追加すること
app.get("/movie", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('movie', {data: movie} );
});

// Create
app.get("/movie/create", (req, res) => {
  res.redirect('/public/movie_new.html');
});

// 詳細表示
app.get("/movie/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = Number(req.params.number);
  const detail = movie[number];

  if (!detail) {
    return res.status(404).send("指定された作品データが見つかりません");
  }

  res.render('movie_detail', {
    id: number,
    data: detail
  });
});

// Delete
app.get("/movie/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来ならここにDBとのやり取りが入る
  const number = Number(req.params.number);

  if (!movie[number]) {
    return res.status(404).send("削除対象の作品データが見つかりません");
  }

  movie.splice(number, 1);
  res.redirect('/movie');
});

// Create
app.post("/movie", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = movie.length + 1;
  const title = req.body.title;
  const director = req.body.director;
  const year = Number(req.body.year);

  movie.push({ id: id, title: title, director: director, year: year });

  console.log(movie);
  res.redirect('/movie');
});

// Edit
app.get("/movie/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = Number(req.params.number);
  const detail = movie[number];

  // 指定されたデータが存在しない場合のエラーハンドリング
  if (!detail) {
    return res.status(404).send("指定された作品データが見つかりません");
  }

  res.render("movie_edit", { id: number, data: detail });
});

// Update
app.post("/movie/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  const number = Number(req.params.number);

  // 指定されたデータが存在しない場合のエラーハンドリング
  if (!movie[number]) {
    return res.status(404).send("更新対象の作品データが見つかりません");
  }

  movie[number].title = req.body.title;
  movie[number].director = req.body.director;
  movie[number].year = Number(req.body.year);

  console.log(movie);
  res.redirect("/movie");
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
