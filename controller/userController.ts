import * as db from "../fake-db";

export const getUserByEmailIdAndPassword = async (
  uname: string,
  password: string
) => {
  let user;
  try {
    user = db.getUserByUsername(uname);
  } catch {
    return null;
  }
  if (user) {
    if (user.password === password) {
      return user;
    } else {
      return null;
    }
  }
};

export const getUserById = async (id: string) => {
  let user = db.getUser(id);
  if (user) {
    return user;
  }
  return null;
};
