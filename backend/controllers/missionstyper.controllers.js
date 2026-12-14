import * as missionstyperRepository from "../repositories/missionstyper.repositories.js";

// GET /missionstyper
export async function getAllMissionstyper(req, res) {
    const missionstyper = await missionstyperRepository.getAllMissionstyper();
    res.status(200).json(missionstyper);
}

// GET /missionstyper/:id
export async function getMissionstyperById(req, res) {

    const type = await missionstyperRepository.getMissionstyperById(req.params.id);
    if (type) {
      res.status(200).json(type);
    } else {
      res.sendStatus(404);
    }
}