import * as kraefterRepository from "../repositories/kraefter.repository.js";
import HTTPError from "../errorhandling/HTTPError.js";

export const getAllKraefterController = async (req, res) => {
  const kraefter = await kraefterRepository.getAllKraefter();
  res.status(200).json(kraefter);
};

export const getKraefterByIdController = async (req, res) => {
  const { id } = req.params;
  const kraeft = await kraefterRepository.getKraefterById(id);

  if (!kraeft) {
    throw new HTTPError("Kraft ikke fundet", 404);
  }

  res.status(200).json(kraeft);
};

export const createKraefterController = async (req, res) => {
  const newKraeft = await kraefterRepository.createKraeft(req.body);
  res.status(201).json(newKraeft);
};

export const updateKraefterController = async (req, res) => {
  const { id } = req.params;
  const existingKraeft = await kraefterRepository.getKraefterById(id);

  if (!existingKraeft) {
    throw new HTTPError("Kraft ikke fundet", 404);
  }

  const updatedKraeft = await kraefterRepository.updateKraefter(id, {
    ...existingKraeft,
    ...req.body,
  });

  res.status(200).json(updatedKraeft);
};

export const deleteKraefterController = async (req, res) => {
  const { id } = req.params;
  const deletedKraeft = await kraefterRepository.deleteKraeft(id);

  if (!deletedKraeft) {
    throw new HTTPError("Kraft ikke fundet", 404);
  }

  res.status(200).json(deletedKraeft);
};