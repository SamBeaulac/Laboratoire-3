const express = require("express"); // importe le module express
const app = express(); // création d'une application express
const port = 8080; // défini le # de port

// route get pour la racine "/"
app.get("/", function (req, res, next) {
  res.send("<h1>Page Accueil</h1>");
});

// route get pour la racine "/contact"
app.get("/contact", function (req, res, next) {
  res.send(`<html>
    <head>
      <title>Contact</title>
    </head>
    <body>
      <h1>Mes informations</h1>
      <table style="border: 1px solid black;">
        <tr>
          <th>Prénom</th>
          <th>Nom</th>
          <th>Adresse</th>
          <th>Courriel</th>
          <th>Téléphone</th>
        </tr>
        <tr>
          <td>Samuel</td>
          <td>Beaulac</td>
          <td>100 Rue Duquet, Sainte-Thérèse, QC J7E 3G6</td>
          <td>contact@clg.com</td>
          <td>(450) 430-3120</td>
        </tr>
      </table>
    </body>
  </html>`);
});

modules = {
  1: `<h1>Module 1</h1><a href=" / ">Accueil</a>`,
  2: `<h1>Module 2</h1><a href=" / ">Accueil</a>`,
  3: `<h1>Module 3</h1><a href=" / ">Accueil</a>`,
  4: `<h1>Module 4</h1><a href=" / ">Accueil</a>`,
  5: `<h1>Module 5</h1><a href=" / ">Accueil</a>`,
  6: `<h1>Module 6</h1><a href=" / ">Accueil</a>`,
};

app.get("/module/:id", function (req, res, next) {
  id = req.params.id;

  if (modules[id]) {
    res.send(`
      <html>
        <head>
          <title>Module ${id}</title>
        </head>
        <body>
          ${modules[id]}
        </body>
      </html>
    `);
  } else {
    res.status(404).send("<h1>Module introuvable</h1>");
  }
});

// intercepte toutes les requetes qui n'ont pas trouvé de route
app.use(function (req, res) {
  res.writeHead(404);
  res.end("Page introuvable");
});

app.listen(port); // démarre le serveur
console.log(`Le serveur est lancé sur le port ${port}`);
