import { hashSync } from "bcryptjs";

const userData = {
  users: [
    {
      name: "Admin",
      email: "admin@example.com",
      password: hashSync("12345", 10),
      role: "ADMIN",
    },
    {
      name: "User",
      email: "user@example.com",
      password: hashSync("12345", 10),
      role: "USER",
    },
  ],
};

export default userData;
