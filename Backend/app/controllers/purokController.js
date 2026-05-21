import db from "../models/index.js";

const Purok = db.sequelize.models.Purok;

export const findAll = async (req, res) => {
    try {
        const puroks = await Purok.findAll({
            order: [["purok_id", "ASC"]],
        });
        res.status(200).send(puroks);
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};