const express = require("express");
const mysql = require("mysql2");
const path = require("path");
const app = express();

app.use(express.json());
app.use(express.urlencoded({
    extended: true
}));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "../views"));
app.use(express.static(path.join(__dirname, "../public")));

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "db_test"
});
db.connect((err) => {
    if(err){
      console.error("Erro ao conectar no banco:", err);
    }
    else{
      console.log("Conectado ao MySQL.");
    }
});

app.get("/", (req, res) => {
    res.redirect("/infoDB");
});

app.get("/infoDB", (req, res) => {
    const sql = "SELECT * FROM infoDB";

    db.query(sql, (err, result) => {
        if(err){
            console.error("Erro ao buscar dados: ", err);
            return res.status(500).send(err);
        }
        else{
            res.render("index", {
                info: result
            });
        }
    });
});

app.get("/infoDB-img", (req, res) => {
    const sql = "SELECT url_banner FROM infoDB";

    db.query(sql, (err, result) => {
        if(err){
            console.error("Erro ao buscar dados: ", err);
            return res.status(500).send(err);
        }
        else{
            res.render("pageTest", {
                info: result
            });
        }
    });
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});



