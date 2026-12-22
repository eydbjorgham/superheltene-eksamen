import * as helteRepository from "../repositories/helte.repositories.js";

// GET /helte
export async function getAllHelte(req, res) {
    const helte = await helteRepository.getAllHelte();
    res.status(200).json(helte);

}

// GET /helte/:id
export async function getHelteById(req, res) {
    const helt = await helteRepository.getHelteById(req.params.id);
    if (helt) {
      res.status(200).json(helt);
    } else {
      res.sendStatus(404);
    }
}

export async function getPopulaereHelte(req, res) {
  const populaereHelte = await helteRepository.getPopulaereHelte();
  res.status(200).json(populaereHelte);
  
}