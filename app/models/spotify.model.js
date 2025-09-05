//Utilizamos module.export para exportar objetos para que puedan ser utilizados en otras clases
module.exports = (sequelize, Sequelize) => {
// usamos el sequelize.defina para "definir" el nombre de la entity en la BD, en este caso "cliente"
// Usamos type.Sequelize para definir el tipo de datos de cada atributo de la entidad 
    const Spotify = sequelize.define("spotify", {
        nombreCancion: {
            type: Sequelize.STRING
        },
        descripcion: {
            type: Sequelize.STRING
        },
        artista: {
            type: Sequelize.STRING
        },
        duracion: {
            type: Sequelize.INTEGER
        },
        extensionCancion: {
            type: Sequelize.STRING
        },
        album: {
            type: Sequelize.STRING
        },
        year: {
            type: Sequelize.INTEGER
        },
    });
    return Spotify;
};

