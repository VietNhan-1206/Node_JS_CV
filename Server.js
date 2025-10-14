const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();

// Cấu hình EJS và thư mục views
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Thư mục chứa CSS tĩnh
app.use("/css", express.static(path.join(__dirname, "public/css")));

// Route chính

app.get("/", (req, res) => {
  fs.readFile(path.join(__dirname, "data.json"), "utf-8", (err, data) => {
    if (err) return res.status(500).send("Lỗi đọc dữ liệu");
    const cvData = JSON.parse(data);
    res.render("index", { cv: cvData });
  });
});

// Start server
app.listen(3000, () => console.log("Server đang chạy tại http://localhost:3000"));
