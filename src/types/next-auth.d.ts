import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: "ADMIN" | "OWNER" | "CUSTOMER";
    } & DefaultSession["user"];
  }

  interface User {
    role: "ADMIN" | "OWNER" | "CUSTOMER";
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role: "ADMIN" | "OWNER" | "CUSTOMER";
  }
}
