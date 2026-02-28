import { Strategy as GitHubStrategy } from "passport-github2";
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import User from "../models/user.model.js";

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "/auth/google/callback",
    },
    function (accessToken, refreshToken, profile, done) {
      // Here you would usually find or create a user in your database
      const user = {
        googleId: profile.id,
        name: profile.displayName,
        email: profile.emails[0].value,
        username:
          profile.emails[0].value.split("@")[0] +
          Math.floor(Math.random() * 1000),
      };
      return done(null, profile);
    },
  ),
);

passport.use(
  new GitHubStrategy(
    {
      clientID: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
      callbackURL: "/auth/github/callback",
    },
    async function (accessToken, refreshToken, profile, done) {
      try {
        let user = await User.findOne({ "providers.github.id": profile.id });

        if (!user) {
          user = await User.create({
            email: profile.emails?.[0]?.value,
            displayName: profile.displayName,
            providers: {
              github: {
                id: profile.id,
                username: profile.username,
              },
            },
          });
        }
        return done(null, user);
      } catch (err) {
        return done(err);
      }
    },
  ),
);

export default passport;
