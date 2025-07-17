import Infirmier from "../models/infirmier.js";

export function getAllInfirmiers(req, res) {
  Infirmier.find()
    .then(function (infirmier) {
      res.status(200).json({ message: "voici tous les infirmiers", infirmier });
    })
    .catch(function (err) {
      res.status(500).json({ message: "Aucun infirmier touvé" }, err.message);
    });
}

export function getOneInfirmier(req, res) {
  const infirmierId = req.params.id;

  Infirmier.findById(infirmierId)
    .then(function (foundInfirmier) {
      if (!foundInfirmier) {
        return res.status(404).json({ message: "Infirmier non trouvé" });
      }

      res.status(200).json({ message: "Infirmé trouvé" });
    })
    .catch(function (err) {
      res.status(500).json("Erreur lors de la récupération de l'infirmier", {
        message: err.message,
      });
    });
}

export function addInfirmier(req, res) {
  const newInfirmier = new Infirmier({
    nom: req.body.nom,
    prenom: req.body.prenom,
    email: req.body.email,
    telephone: req.body.telephone,
    motDePasse: req.body.motDePasse,
    role: req.body.role,
  });

  newInfirmier
    .save()
    .then(function () {
      res.status(201).json({ message: "nouvel infirmier ajouté !" });
    })
    .catch(function (err) {
      res.status(500).json({ message: err.message });
    });
}

export function modifyInfirmier(req, res) {
  const infirmierId = req.params.id;
  const dataUpdated = req.body;

  Infirmier.findByIdAndUpdate(infirmierId, dataUpdated, { new: true })
    .then(function (foundInfirmier) {
      if (!foundInfirmier) {
        return res.status(404).json({ message: "Infirmier non trouvé !" });
      }
      res.status(200).json({ message: "Infirmier trouvé", infirmier: foundInfirmier });
    })
    .catch(function (err) {
      res.status(500).json({ message: err.message });
    });
}

export function deleteInfirmier(req, res) {
  const infirmierId = req.params.id;

  Infirmier.findByIdAndDelete(infirmierId)
    .then(function (foundInfirmier) {
      if (!foundInfirmier) {
        return res.status(404).json({ message: "Non autorisé !" });
      }
      res
        .status(200)
        .json({ message: `Infirmier supprimé avec succès ${foundInfirmier}` });
    })
    .catch(function (err) {
      res.status(500).json({ message: err.message });
    });
}
