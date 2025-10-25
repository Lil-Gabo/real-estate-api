const validatePropiedad = (req, res, next) => {
    const { titulo, ubicacion, precio, area, habitaciones, banos } = req.body;


    if (!titulo || !ubicacion || !precio || !area || !habitaciones || !banos) {
        return res.status(400).json({ error: "Faltan campos obligatorios: titulo, ubicacion, precio, area, habitaciones, banos." });
    }


    if (typeof titulo !== 'string' || typeof ubicacion !== 'string') {
        return res.status(400).json({ error: "Titulo y Ubicacion deben ser strings." });
    }
    if (typeof precio !== 'number' || typeof area !== 'number' || 
        typeof habitaciones !== 'number' || typeof banos !== 'number') {
        return res.status(400).json({ error: "Precio, Area, Habitaciones y Baños deben ser números." });
    }


    if (precio <= 0 || area <= 0 || habitaciones < 0 || banos < 0) {
        return res.status(400).json({ error: "Los valores numéricos deben ser positivos o cero (para habitaciones/baños)." });
    }

    next();
};

module.exports = { validatePropiedad };