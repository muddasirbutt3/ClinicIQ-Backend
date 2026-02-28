export const options = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  path: "/",
};
export const requestResetHTML = (resetUrl) => {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Hackathon-Boilerplate</title>
  </head>
  <body>
    <a href='${resetUrl}'>Reset password</a>
  </body>
</html>
`;
};
export const alertUser = () => {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Hackathon-Boilerplate</title>
  </head>
  <body>
    <strong>Alert user</strong>
  </body>
</html>
`;
};
