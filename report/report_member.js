
"use strict";

const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.use("/public", express.static(__dirname + "/public"));

// サークルメンバーの初期データ
let members = [
  { id: 1, student_id: "26G2032", name: "福澤拓郎", grade: 1, role: "", department: "外国語学部" },
  { id: 2, student_id: "24Y0073", name: "クリストバルコロン", grade: 3, role: "書記", department: "薬学部" },
  { id: 3, student_id: "23D1088", name: "清水優花里", grade: 4, role: "部長", department: "デザイン工学部" },
  { id: 4, student_id: "25F1000", name: "山本 拓海", grade: 2, role: "副部長", department: "福祉学部" },
  { id: 5, student_id: "25A1042", name: "山田花子", grade: 2, role: "", department: "建築学部" },
  { id: 6, student_id: "26M1989", name: "毛沢西", grade: 1, role: "", department: "メディア学部" },
];

// 一覧表示
app.get("/members", (req, res) => {
  res.render("member", { data: members });
});

// 新規登録画面
app.get("/members/create", (req, res) => {
  res.redirect("/public/member_new.html");
});

// 詳細表示
app.get("/members/:number", (req, res) => {
  const number = Number(req.params.number);
  const detail = members[number];

  if (!detail) {
    return res.status(404).send("指定されたメンバーデータが見つかりません");
  }

  res.render("member_detail", {
    id: number,
    data: detail,
  });
});

// 削除
app.get("/members/delete/:number", (req, res) => {
  const number = Number(req.params.number);

  if (!members[number]) {
    return res.status(404).send("削除対象のメンバーデータが見つかりません");
  }

  members.splice(number, 1);
  res.redirect("/members");
});

// 新規登録
app.post("/members", (req, res) => {
  const student_id = req.body.student_id;
  const name = req.body.name;
  const grade = Number(req.body.grade);
  const role = req.body.role;
  const department = req.body.department;

  const id = members.length + 1;

  members.push({
    id: id,
    student_id: student_id,
    name: name,
    grade: grade,
    role: role,
    department: department,
  });

  console.log(members);
  res.redirect("/members");
});

// 編集画面
app.get("/members/edit/:number", (req, res) => {
  const number = Number(req.params.number);
  const detail = members[number];

  if (!detail) {
    return res.status(404).send("指定されたメンバーデータが見つかりません");
  }

  res.render("member_edit", {
    id: number,
    data: detail,
  });
});

// 更新
app.post("/members/update/:number", (req, res) => {
  const number = Number(req.params.number);

  if (!members[number]) {
    return res.status(404).send("更新対象のメンバーデータが見つかりません");
  }

  const student_id = req.body.student_id;
  const name = req.body.name;
  const grade = Number(req.body.grade);
  const role = req.body.role;
  const department = req.body.department;

  members[number].student_id = student_id;
  members[number].name = name;
  members[number].grade = grade;
  members[number].role = role;
  members[number].department = department;

  console.log(members);
  res.redirect("/members");
});

app.listen(8080, () => console.log("Member app listening on port 8080!"));
