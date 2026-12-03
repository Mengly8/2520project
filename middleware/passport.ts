import passport from "passport";
import { Strategy as LocalStrategy, IVerifyOptions } from "passport-local";

import {
  getUserByEmailIdAndPassword,
  getUserById,
} from "../controller/userController";

declare global {
  namespace Express {
    interface User {
      id: number;
      uname: string;
      password: string;
    }
  }
}

// ⭐ TODO: Passport Types
const localLogin = new LocalStrategy(
  {
    usernameField: "uname",
    passwordField: "password",
  },
  async (
    uname: string,
    password: string,
    done: (error: any, user?: Express.User | false, options?: IVerifyOptions) => void
  ) => {
    const user = await getUserByEmailIdAndPassword(uname, password);
    return user
      ? done(null, user)
      : done(null, false, {
          message: "Your login details are not valid. Please try again.",
        });
  }
);

// ⭐ TODO: Passport Types
passport.serializeUser(function (
  user: Express.User,
  done: (err: any, id?: number) => void
) {
  console.log("serialize: " + user.id);
  done(null, user.id);
});


// ⭐ TODO: Passport Types
passport.deserializeUser(async function (
  id: number,
  done: (err: any, user?: Express.User | false | null) => void
) {
  const user = await getUserById(String(id));
  if (user) {
    done(null, user);
  } else {
    done({ message: "User not found" }, null);
  }
});

export default passport.use(localLogin);