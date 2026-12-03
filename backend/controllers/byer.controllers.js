import * as byerRepository from "../repositories/byer.repositories.js";

// GET All byer
export async function getAllByer(req, res) {
  try {
    const byer = await byerRepository.getAllByer();
    res.status(200).json(byer);
  } catch (error) {
    console.log(error);
    res.sendStatus(500);
  }
}

// GET Single byer
export async function getSingleByer(req, res) {
  try {
    const id = req.params.id;
    const by = await byerRepository.getSingleByer(id);

    if (!by) {
      return res.status(404).json({ message: "By ikke fundet" });
    }

    res.status(200).json(by);
  } catch (error) {
    console.log(error);
    res.sendStatus(500);
  }
}