const express = require("express");
const router = express.Router();
const authenticateToken = require("../middlewares/authenticateToken");
const authorizeRoles = require("../middlewares/authorizeRoles");
const {
    getAllEquipments,
    getEquipmentById,
    createEquipment,
    updateEquipment,
    deleteEquipment
} = require("../controllers/equipmentController");

// Todas as rotas de equipamentos exigem ID Token válido.
router.use(authenticateToken);

router.get("/", getAllEquipments);
router.get("/:id", getEquipmentById);
// Escrita restrita aos perfis admin e editor; leitura liberada a qualquer perfil.
router.post("/", authorizeRoles("admin", "editor"), createEquipment);
router.put("/:id", authorizeRoles("admin", "editor"), updateEquipment);
router.delete("/:id", authorizeRoles("admin", "editor"), deleteEquipment);

module.exports = router;
