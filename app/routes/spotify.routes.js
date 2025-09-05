module.exports = app => {
    const spotify = require("../controllers/spotify.controller.js");
    var router = require("express").Router();
    // Create a new music
    router.post("/create/", spotify.create);
    // Retrieve all music
    router.get("/", spotify.findAll);
    // Retrieve all published music
    router.get("/status", spotify.findAllStatus);
    // Retrieve a single music with id
    router.get("/:id", spotify.findOne);
    // Update a music with id
    router.put("/update/:id", spotify.update);
    // Delete a music with id
    router.delete("/delete/:id", spotify.delete);
    // Delete all music
    router.delete("/delete/", spotify.deleteAll);
    // Podemos utilizar como una ocpion app.use("EndPoint",router" para simplicar el URI
    // Ej.  http://localhost:Puerto/api/spotify/
    app.use("/api/spotify", router);
};