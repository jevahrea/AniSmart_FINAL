import { findAll } from "../controllers/purokController.js";

export default (app) => {
    app.get("/api/puroks", findAll);
};