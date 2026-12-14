import * as byerRepository from "../repositories/byer.repositories.js";

// GET All byer
export async function getAllByer(req, res) {
    const byer = await byerRepository.getAllByer();
    res.status(200).json(byer);
}

// GET Single byer
export async function getSingleByer(req, res) {
    const id = req.params.id;
    const by = await byerRepository.getSingleByer(id);
    if (!by) {
      return res.status(404).json({ message: "By ikke fundet" });
    }

    res.status(200).json(by);
}