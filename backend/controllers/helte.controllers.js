import * as helteRepository from "../repositories/helte.repositories.js";

// GET /helte
export async function getAllHelte(req, res) {
    const helte = await helteRepository.getAllHelte();
    res.status(200).json(helte);

}

// GET /helte/:id
export async function getHelteById(req, res) {
    const student = await helteRepository.getHelteById(req.params.id);
    if (student) {
      res.status(200).json(student);
    } else {
      res.sendStatus(404);
    }
}