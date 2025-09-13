/*
  Laboratoire 3
  Auteur : Samuel Beaulac
  Dernière mise à jour : 12/09/25
*/

const express = require("express"); // importe le module express
const app = express(); // création d'une application express
const port = 8080; // défini le # de port

// configuration de EJS
app.set("view engine", "ejs");
app.set("views", __dirname + "/views");

// route get pour la racine "/"
app.get("/", function (req, res) {
  res.render("index");
});

// route get pour "/contact"
app.get("/contact", function (req, res) {
  res.send(`
    <!DOCTYPE html>
    <html lang="fr">
    <head>
      <title>Contact</title>
    </head>
    <body>
      <h1>Mes informations</h1>
      <table style="border: 1px solid black; border-collapse: collapse; width: 100%; max-width: 800px; text-align: left; font-family: Arial, sans-serif;">
      <thead>
        <tr style="background-color: lightgray;">
          <th style="border: 1px solid black; padding: 0.5rem;">Prénom</th>
          <th style="border: 1px solid black; padding: 0.5rem;">Nom</th>
          <th style="border: 1px solid black; padding: 0.5rem;">Adresse</th>
          <th style="border: 1px solid black; padding: 0.5rem;">Courriel</th>
          <th style="border: 1px solid black; padding: 0.5rem;">Téléphone</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td style="border: 1px solid black; padding: 0.5rem;">Samuel</td>
          <td style="border: 1px solid black; padding: 0.5rem;">Beaulac</td>
          <td style="border: 1px solid black; padding: 0.5rem;">100 Rue Duquet, Sainte-Thérèse, QC J7E 3G6</td>
          <td style="border: 1px solid black; padding: 0.5rem;">contact@clg.com</td>
          <td style="border: 1px solid black; padding: 0.5rem;">(450) 430-3120</td>
        </tr>
      </tbody>
    </table>

          <nav>
        <ul style="list-style: none; padding: 0;">
          <li style="margin-bottom: 0.5rem;"><a href="/">Accueil</a></li>
          <li style="margin-bottom: 0.5rem;"><a href="/reset">Reset</a></li>
          <li style="margin-bottom: 0.5rem"><a href="/controle">Controle</a></li>
          <li style="margin-bottom: 0.5rem;"><a href="/module/1">Module 1</a></li>
          <li style="margin-bottom: 0.5rem;"><a href="/module/2">Module 2</a></li>
          <li style="margin-bottom: 0.5rem;"><a href="/module/3">Module 3</a></li>
          <li style="margin-bottom: 0.5rem;"><a href="/module/4">Module 4</a></li>
          <li style="margin-bottom: 0.5rem;"><a href="/module/5">Module 5</a></li>
          <li style="margin-bottom: 0.5rem;"><a href="/module/6">Module 6</a></li>
        </ul>
      </nav>
    </body>
    </html>
  `);
});

const modules = {
  1: "Module 1",
  2: "Module 2",
  3: "Module 3",
  4: "Module 4",
  5: "Module 5",
  6: "Module 6",
};

const moduleStates = {
  1: "off",
  2: "off",
  3: "off",
  4: "off",
  5: "off",
  6: "off",
};

app.get("/module/:id", function (req, res) {
  const id = req.params.id;
  if (modules[id]) {
    if (moduleStates[id] == "off") {
      moduleStates[id] = "on";
    } else {
      moduleStates[id] = "off";
    }
    res.render("module", { id: id, state: moduleStates[id] });
  } else {
    res.status(404).send("<h1>Module introuvable</h1>");
  }
});

app.get("/reset", function (req, res) {
  moduleStates[1] = "off";
  moduleStates[2] = "off";
  moduleStates[3] = "off";
  moduleStates[4] = "off";
  moduleStates[5] = "off";
  moduleStates[6] = "off";

  res.send(`<!DOCTYPE html>
    <html lang="fr">
    <head>
      <title>Reset</title>
    </head>
    <body>
      <h1>Reset</h1>
      <nav>
        <ul style="list-style: none; padding: 0;">
          <li style="margin-bottom: 0.5rem;"><a href="/">Accueil</a></li>
          <li style="margin-bottom: 0.5rem;"><a href="/contact">Contact</a></li>
          <li style="margin-bottom: 0.5rem"><a href="/controle">Controle</a></li>
          <li style="margin-bottom: 0.5rem;"><a href="/module/1">Module 1</a></li>
          <li style="margin-bottom: 0.5rem;"><a href="/module/2">Module 2</a></li>
          <li style="margin-bottom: 0.5rem;"><a href="/module/3">Module 3</a></li>
          <li style="margin-bottom: 0.5rem;"><a href="/module/4">Module 4</a></li>
          <li style="margin-bottom: 0.5rem;"><a href="/module/5">Module 5</a></li>
          <li style="margin-bottom: 0.5rem;"><a href="/module/6">Module 6</a></li>
        </ul>
      </nav>
    </body>
    </html>`);
});

app.get("/controle", function (req, res) {
  res.render("controle", {
    modules: modules,
    moduleStates: moduleStates,
  });
});

// intercepte toutes les requetes qui n'ont pas trouvé de route
app.use(function (req, res) {
  res.writeHead(404);
  res.end("Page introuvable");
});

app.listen(port); // démarre le serveur
