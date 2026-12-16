import * as kunderRepository from "../repositories/kunder.repository.js";
import HTTPError from "../errorhandling/HTTPError.js";

export const getAllKunder = async (req, res) => {
  const kunder = await kunderRepository.getAllKunder();
  res.status(200).json(kunder);
};

export const getKunderById = async (req, res) => {
  const { id } = req.params;
  const kunde = await kunderRepository.getKunderById(id);

  if (!kunde) {
    throw new HTTPError("Kunde ikke fundet", 404);
  }

  res.status(200).json(kunde);
};

export const createKunder = async (req, res) => {
  const { navn, email } = req.body;

  if (!navn || !email) {
    throw new HTTPError("Navn og email påkræves", 400);
  }

  const newKunde = await kunderRepository.createKunder(req.body);
  res.status(201).json(newKunde);
};

export const updateKunder = async (req, res) => {
  const { id } = req.params;
  const existingKunde = await kunderRepository.getKunderById(id);

  if (!existingKunde) {
    throw new HTTPError("Kunde ikke fundet", 404);
  }

  const updatedKunde = await kunderRepository.updateKunder(id, {
    ...existingKunde,
    ...req.body,
  });

  res.status(200).json(updatedKunde);
};

export const deleteKunder = async (req, res) => {
  const { id } = req.params;
  const deletedKunde = await kunderRepository.deleteKunder(id);

  if (!deletedKunde) {
    throw new HTTPError("Kunde ikke fundet", 404);
  }

  res.status(200).json(deletedKunde);
};