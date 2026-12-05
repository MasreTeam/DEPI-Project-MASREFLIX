/** Parses and replaces `req.body` with the validated value from a Zod schema. */
export const validateBody = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body ?? {});
  if (!result.success) {
    const fields = {};
    for (const issue of result.error.issues) {
      const key = issue.path.join('.') || '_';
      if (!fields[key]) fields[key] = issue.message;
    }
    return res.status(400).json({
      error: { message: 'Please check the form and try again.', fields },
    });
  }
  req.body = result.data;
  return next();
};
