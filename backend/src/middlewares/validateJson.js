const validateJson = (err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({ 
            status: "error", 
            message: "Formato JSON inválido. Revisa tu sintaxis." 
        });
    }
    next();
};

module.exports = validateJson;