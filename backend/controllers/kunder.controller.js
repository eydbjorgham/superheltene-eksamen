import * as kunderRepository from "../repositories/kunder.repository.js";

export const getAllKunderController = async (req, res) => {
  try {
    const kunder = await kunderRepository.getAllKunder();
    res.status(200).json(kunder);
  } catch (error) {
    console.error(err);
    res.status(500).json({ message: "Fejl ved hentning af kunder" });
  }
};

export const getKunderByIdController = async (req, res) => {
  try {
    const { id } = req.params;
    const kunde = await kunderRepository.getKunderById(id);

    if (!kunde) {
      return res.status(404).json({ message: "Kunde ikke fundet" });
    }

    res.status(200).json(kunde);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Fejl ved hentning af kunde" });
  }
};

export const createKunderController = async (req, res) => {
  try {
    const newKunde = await kunderRepository.createKunder(req.body);
    res.status(201).json(newKunde);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Fejl ved oprettelse af kunde" });
  }
};

export const updateKunderController = async (req, res) => {
  try {
    const { id } = req.params;
    const existingKunde = await kunderRepository.getKunderById(id);

    if (!existingKunde) {
      return res.status(404).json({ message: "Kunde ikke fundet" });
    }

    const updatedKunde = await kunderRepository.updateKunder(id, {
      ...existingKunde,
      ...req.body,
    });

    res.status(200).json(updatedKunde);
  } catch (erorr) {
    console.error(error);
    res.status(500).json({ message: "Fejl ved opdatering af kunde" });
  }
};

export const deleteKunderController = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedKunde = await kunderRepository.deleteKunder(id);

    if (!deletedKunde) {
      return res.status(404).json({ message: "Kunde ikke fundet" });
    }

    res.status(200).json(deletedKunde);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Fejl ved sletning af kunde" });
  }
};

// import * as kunderRepository from '../repositories/kunder.repository.js';

// export const getAllKunderController = async (req, res) => {
//     const getAllKunder = await kunderRepository.getAllKunder();

//     res.status(200).json(getAllKunder);
// }

// export const getKunderByIdController = async (req, res) => {
//     const { id } = req.params;
//     const kunder = await kunderRepository.getKunderById(id);

//     res.status(200).json(kunder);
// }

// export const createKunderController = async (req, res) => {
//     const { navn, email, by_id } = req.body;
//     const newKunder = await kunderRepository.createKunder(navn, email, by_id);

//     res.status(201).json(newKunder);
// }

// export const updateKunderController = async (req, res) => {
//     const { id } = req.params;
//     const { navn, email, by_id } = req.body;
//     const  existingKunder = await kunderRepository.getKunderById(id);

//     const updatedKunder = await kunderRepository.updateKunder(
//         id, navn, email, by_id
//     );

//     res.status(200).json(updatedKunder);
// }

// export const deleteKunderController = async (req, res) => {
//     const { id } = req.params;
//     const existingKunder = await kunderRepository.deleteKunder(id);

//     res.status(200).json(existingKunder);
// }