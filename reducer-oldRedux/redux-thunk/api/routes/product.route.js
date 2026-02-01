const express = require("express");
const router = express.Router();
const productControllers = require("../controllers/product.controller");

router
  .route("/")
  .get(productControllers.getTours)
  .post(productControllers.createTour);

// router
//   .route("/:id")
//   .patch(toursControllers.updateTour)
//   .delete(toursControllers.deleteTourById);

module.exports = router;
