const validate = (scehma) => (req, res, next) => {
  const {  error } = scehma.validate(req.body, {
    abortEarly: false,
    stripUnknown: false,
    errors: { wrap: { label: "" } },
  });

  if (error) {
    return res.status(400).json({
      success: false,
      message: "invalid fields",
      errors: error?.details?.map((err) => err.message),
    });
  }
  next();
};

export default validate;
