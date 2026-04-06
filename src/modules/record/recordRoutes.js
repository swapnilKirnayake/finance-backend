const express = require("express");
const router = express.Router();

const recordController = require("./recordController");
const { verifyJWT } = require("../../middleware/authMiddleware");
const { allowedRoles } = require("../../middleware/rbacMiddleware");

//Create record (ADMIN only)
router.post("/", verifyJWT, allowedRoles("ADMIN"), recordController.createRecord);

//get all records
router.get("/", verifyJWT, recordController.getRecords);

//get record by id
router.get("/:id", verifyJWT, recordController.getRecordById);

//update record by id
router.patch(
  "/:id",
  verifyJWT,
  allowedRoles("ADMIN"),
  recordController.updateRecord
);

//delete record by id
router.delete(
  "/:id",
  verifyJWT,
  allowedRoles("ADMIN"),
  recordController.deleteRecord
);

module.exports = router;