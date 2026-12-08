import * as kraefterRepository from "../repositories/kraefter.repository.js";

export const getAllKraefterController = async (req, res) => {
    try {
      const kraefter = await kraefterRepository.getAllKraefter();
      res.status(200).json(kraefter);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Fejl ved hentning af kræfter" });
    }
  };
  
  export const getKraefterByIdController = async (req, res) => {
    try {
      const { id } = req.params;
      const kraeft = await kraefterRepository.getKraefterById(id);
  
      if (!kraeft) {
        return res.status(404).json({ message: "Kræfter ikke fundet" });
      }
  
      res.status(200).json(kraeft);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Fejl ved hentning af kræfter" });
    }
  };
  
  export const createKraefterController = async (req, res) => {
    try {
      const newKraeft = await kraefterRepository.createKraeft(req.body);
      res.status(201).json(newKraeft);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Fejl ved oprettelse af kræfter" });
    }
  };
  
  export const updateKraefterController = async (req, res) => {
    try {
      const { id } = req.params;
      const existingKraefter = await kraefterRepository.getKraefterById(id);
  
      if (!existingKraefter) {
        return res.status(404).json({ message: "Kræft ikke fundet" });
      }
  
      const updatedKraefter = await kraefterRepository.updateKræefter(id, {
        ...existingKraefter,
        ...req.body,
      });
  
      res.status(200).json(updatedKraefter);
    } catch (erorr) {
      console.error(err);
      res.status(500).json({ message: "Fejl ved opdatering af kræfter" });
    }
  };
  
  export const deleteKraefterController = async (req, res) => {
    try {
      const { id } = req.params;
      const deletedKraeft = await kraefterRepository.deleteKraefter(id);
  
      if (!deletedKraeft) {
        return res.status(404).json({ message: "Kræfter ikke fundet" });
      }
  
      res.status(200).json(deletedKraeft);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Fejl ved sletning af kræfter" });
    }
  };
