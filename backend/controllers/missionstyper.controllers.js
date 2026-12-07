import * as missionstyperRepository from "../repositories/missionstyper.repositories.js";

// GET /missionstyper
export async function getAllMissionstyper(req, res) {
  try {
    const missionstyper = await missionstyperRepository.getAllMissionstyper();
    res.status(200).json(missionstyper);
  } catch (error) {
    console.log(error);
    res.sendStatus(500);
  }
}

// GET /missionstyper/:id
export async function getMissionstyperById(req, res) {
  try {
    const type = await missionstyperRepository.getMissionstyperById(req.params.id);
    if (type) {
      res.status(200).json(type);
    } else {
      res.sendStatus(404);
    }
  } catch (error) {
    console.log(error);
    res.sendStatus(500);
  }
}