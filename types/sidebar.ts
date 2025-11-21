import { UserRole } from "@prisma/client";
import { UserStatus } from "@prisma/client";
import React from "react";

export type SideNavItem = {
  allowedRole: UserRole[];
  allowedStatus: UserStatus[];
  title: string;
  path: string;
  icon?: React.ReactNode;
  submenu?: boolean;
  subMenuItems?: SideNavItem[];
};

export type SideNavItemGroup = {
  title: string;
  allowedRole: UserRole[];
  allowedStatus: UserStatus[];
  menuList: SideNavItem[];
};
