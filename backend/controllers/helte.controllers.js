import * as helteRepository from "../repositories/helte.repositories.js";

// GET /helte
export async function getAllHelte(req, res) {
  try {
    const helte = await helteRepository.getAllHelte();
    res.status(200).json(helte);
  } catch (error) {
    console.log(error);
    res.sendStatus(500);
  }
}

// GET /helte/:id
export async function getHelteById(req, res) {
  try {
    const student = await helteRepository.getHelteById(req.params.id);
    if (student) {
      res.status(200).json(student);
    } else {
      res.sendStatus(404);
    }
  } catch (error) {
    console.log(error);
    res.sendStatus(500);
  }
}