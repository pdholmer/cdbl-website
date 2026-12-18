import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useTrainingAccess } from "@/hooks/useTraining";

/** Allows only training editors (admins, board members and coaches). */
export const TrainingStaffRoute = ({ children }: { children: ReactNode }) => {
  const { loading, isAuthenticated, canEdit } = useTrainingAccess();

  if (loading) return null;
  if (!isAuthenticated || !canEdit) return <Navigate to="/" replace />;

  return <>{children}</>;
};
