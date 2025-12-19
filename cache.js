const patientCache = new Map();

module.exports = {
    getPatient(id) {
        return patientCache.get(id);
    },
    setPatient(id, data) {
        patientCache.set(id, data);
    },
    deletePatient(id) {
        patientCache.delete(id);
    },
    getAll() {
        return [...patientCache.values()];
    }
};
