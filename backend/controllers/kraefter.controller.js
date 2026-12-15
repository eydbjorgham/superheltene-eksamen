import * as kraefterRepository from "../repositories/kraefter.repository.js";
import HTTPError from "../errorhandling/HTTPError.js";

export const getAllKraefter = async (req, res) => {
  const kraefter = await kraefterRepository.getAllKraefter();
  res.status(200).json(kraefter);
};

export const getKraefterById = async (req, res) => {
  const { id } = req.params;
  const kraeft = await kraefterRepository.getKraefterById(id);

  if (!kraeft) {
    throw new HTTPError("Kraft ikke fundet", 404);
  }

  res.status(200).json(kraeft);
};

