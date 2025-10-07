import { createAccessControl } from "better-auth/plugins/access";
import { defaultStatements, adminAc } from "better-auth/plugins/admin/access";

const statements = {
  ...defaultStatements,
  posts: ["create", "read", "update", "delete", "update:own", "delete:own"],
} as const;

export const ac = createAccessControl(statements);

export const roles = {
  USER: ac.newRole({
    posts: ["create", "read", "update:own", "delete:own"],
  }),

  FIRSTC: ac.newRole({
    posts: ["create", "read", "update:own", "delete:own"],
    // Additional permissions for first class users
  }),

  SECONDC: ac.newRole({
    posts: ["create", "read", "update:own", "delete:own"],
    // Additional permissions for second class users
  }),

  THIRDC: ac.newRole({
    posts: ["create", "read", "update:own", "delete:own"],
    // Additional permissions for third class users
  }),

  ADMIN: ac.newRole({
    posts: ["create", "read", "update", "delete", "update:own", "delete:own"],
    ...adminAc.statements,
  }),
};
