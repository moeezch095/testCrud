export const validateRequest = (schema) => {
return (req, res, next) => {
const { error } = schema.validate(req.body);

if (error) {
    res.status(404).json({ success: false, message: error.details[0].message});
}

next();

};

};