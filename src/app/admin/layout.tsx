"use client";

import React, { useEffect } from "react";
import { useRouteGuard } from "@/app/_hooks/useRouteGuard";

interface Props {
  children: React.ReactNode;
}

const AdminLayout = ({ children }: Props) => {
  const { isAuthenticated } = useRouteGuard();

  useEffect(() => {
    if (!isAuthenticated) {
      return;
    }

    document.documentElement.classList.add("admin-theme-active");
    document.body.classList.add("admin-theme-active");

    return () => {
      document.documentElement.classList.remove("admin-theme-active");
      document.body.classList.remove("admin-theme-active");
    };
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return null;
  }
  return <div className="admin-theme text-white">{children}</div>;
};

export default AdminLayout;
