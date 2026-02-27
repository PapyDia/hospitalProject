import RendezVous from "../models/rendez-vous.js";
import { sendEmail } from "../utils/mailer.js";

export const getAllRendezVous = (req, res) => {
  RendezVous.find()
    .then((rendezVous) => {
      res
        .status(200)
        .json({ message: "Voici tous les rendez-vous", rendezVous });
    })
    .catch((err) => {
      res.status(500).json({
        message: "Erreur lors de la récupération des rendez-vous",
        error: err.message,
      });
    });
};
export const getOneRendezVous = (req, res) => {
  const rendezVousId = req.params.id;

  RendezVous.findById(rendezVousId)
    .then((foundRendezVous) => {
      if (!foundRendezVous) {
        return res
          .status(404)
          .json({ message: "Ce rendez-vous n'est pas enregistré !" });
      }
      res
        .status(200)
        .json({ message: "Voici le rendez-vous", rendezVous: foundRendezVous });
    })
    .catch((err) => {
      res.status(500).json({
        message: "Erreur lors de la récupération du rendez-vous",
        error: err.message,
      });
    });
};

export const addRendezVous = async (req, res) => {
  try {
    const { date, heure, patientId, medecinId } = req.body;

    const rendezVous = await RendezVous.create({
      date,
      heure,
      patientId,
      medecinId,
      notificationEnvoyee: false,
    });

    const rdvComplet = await RendezVous.findById(rendezVous._id)
      .populate("patientId")
      .populate("medecinId");

    await sendEmail({
      to: rdvComplet.patientId.email,
      subject: "Rendez-vous",
      text: `Bonjour ${rdvComplet.patientId.prenom} ${rdvComplet.patientId.nom},
        Votre rendez est fixé avec Docteur ${rdvComplet.medecinId.nom} ${rdvComplet.medecinId.specialite}.`,
      html: `<h2>Confirmation de rendez-vous</h2>
    <p>Bonjour <strong>${rdvComplet.patientId.prenom} ${rdvComplet.patientId.nom}</strong>,</p>
    <p>
      Votre rendez-vous est fixé avec 
      <strong>Docteur ${rdvComplet.medecinId.nom}</strong> 
      (${rdvComplet.medecinId.specialite}).
    </p>
    <p>Le ${rdvComplet.date}</p>
    <h3>Merci ! 😊</h3>
  `,
    });

    res.status(201).json({
      message: "Rendez-vous créé avec succès",
      rendezVous: rdvComplet,
    });
  } catch (err) {
    res.status(500).json({
      message: "Erreur lors de l'ajout du nouveau rendez-vous",
      error: err.message,
    });
  }
};

export const modifyRendezVous = (req, res) => {
  const rendezVousId = req.params.id;
  const dataUpdated = req.body;

  RendezVous.findByIdAndUpdate(rendezVousId, dataUpdated, { new: true })
    .then((foundRendezVous) => {
      if (!foundRendezVous) {
        return res.status(404).json({ message: "Rendez-vous non trouvé !" });
      }
      res.status(200).json({
        message: "Rendez-vous modifié avec succès",
        rendezVous: foundRendezVous,
      });
    })
    .catch((err) => {
      res.status(500).json({
        message: "Erreur lors de la modification du rendez-vous",
        error: err.message,
      });
    });
};

export const deleteRendezVous = (req, res) => {
  const rendezVousId = req.params.id;

  RendezVous.findByIdAndDelete(rendezVousId)
    .then((deletedRendezVous) => {
      if (!deletedRendezVous) {
        return res.status(404).json({ message: "Rendez-vous non trouvé" });
      }
      res.status(200).json({ message: "Rendez-vous supprimé avec succès" });
    })
    .catch((err) => {
      res.status(500).json({
        message: "Erreur lors de la suppression du rendez-vous",
        error: err.message,
      });
    });
};
