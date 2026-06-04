import clientesController from "../controllers/clientesController";

router.get("/", clientesController.showClientes);
router.get("/:id", clientesController.getClienteById);
router.post("/", validateCliente, clientesController.createCliente);
router.put("/:id", validateCliente, clientesController.updateCliente);
router.delete("/:id", clientesController.deleteCliente);







const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;















const express = {
    Router: () => { },
    use: () => { }
}

import express from "express";
const router = express.Router()

import { Router } from "express";
const router2 = Router()