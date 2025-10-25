const { db } = require('../config/Firebase');

const propiedadesCollection = db.collection('propiedades');

const getAllPropiedades = async (req, res) => {
    try {
        const snapshot = await propiedadesCollection.get();
        const propiedades = [];
        snapshot.forEach(doc => {
            propiedades.push({ id: doc.id, ...doc.data() });
        });
        return res.status(200).json(propiedades);
    } catch (error) {
        console.error('Error al obtener propiedades:', error);
        return res.status(500).json({ error: 'Error interno del servidor al obtener la lista.' });
    }
};

const createPropiedad = async (req, res) => {
    try {
        const nuevaPropiedad = req.body;
        const docRef = await propiedadesCollection.add(nuevaPropiedad);
        
        return res.status(201).json({
            id: docRef.id,
            message: 'Propiedad agregada exitosamente',
            ...nuevaPropiedad
        });
    } catch (error) {
        console.error('Error al agregar propiedad:', error);
        return res.status(500).json({ error: 'Error interno del servidor al agregar la propiedad.' });
    }
};

const getPropiedadById = async (req, res) => {
    try {
        const id = req.params.id;
        const doc = await propiedadesCollection.doc(id).get();

        if (!doc.exists) {
            return res.status(404).json({ error: `Propiedad con ID ${id} no encontrada.` });
        }
        
        return res.status(200).json({ id: doc.id, ...doc.data() });
    } catch (error) {
        console.error('Error al obtener propiedad por ID:', error);
        return res.status(500).json({ error: 'Error interno del servidor.' });
    }
};

const updatePropiedad = async (req, res) => {
    try {
        const id = req.params.id;
        const updates = req.body;

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({ error: 'El cuerpo de la petición no puede estar vacío.' });
        }

        const doc = await propiedadesCollection.doc(id).get();
        if (!doc.exists) {
            return res.status(404).json({ error: `Propiedad con ID ${id} no encontrada.` });
        }

        await propiedadesCollection.doc(id).update(updates);
        const updatedDoc = await propiedadesCollection.doc(id).get();

        return res.status(200).json({ 
            message: 'Propiedad actualizada exitosamente',
            id: updatedDoc.id, 
            ...updatedDoc.data()
        });
    } catch (error) {
        console.error('Error al actualizar propiedad:', error);
        return res.status(500).json({ error: 'Error interno del servidor al actualizar la propiedad.' });
    }
};

const deletePropiedad = async (req, res) => {
    try {
        const id = req.params.id;
        
        const doc = await propiedadesCollection.doc(id).get();
        if (!doc.exists) {
            return res.status(404).json({ error: `Propiedad con ID ${id} no encontrada.` });
        }

        await propiedadesCollection.doc(id).delete();
        
        return res.status(200).json({ message: `Propiedad con ID ${id} eliminada exitosamente.` });
    } catch (error) {
        console.error('Error al eliminar propiedad:', error);
        return res.status(500).json({ error: 'Error interno del servidor al eliminar la propiedad.' });
    }
};

module.exports = {
    getAllPropiedades,
    createPropiedad,
    getPropiedadById,
    updatePropiedad,
    deletePropiedad,
};