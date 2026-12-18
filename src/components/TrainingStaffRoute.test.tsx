import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { TrainingAccess } from "@/hooks/useTraining";
import { TrainingStaffRoute } from "./TrainingStaffRoute";

let access: TrainingAccess;

vi.mock("@/hooks/useTraining", () => ({
  useTrainingAccess: () => access,
}));

const renderTrainingRoute = (path: string) => render(
  <MemoryRouter initialEntries={[path]}>
    <Routes>
      <Route path="/" element={<h1>CDBL Home</h1>} />
      <Route path="/training" element={<TrainingStaffRoute><p>Staff training content</p></TrainingStaffRoute>} />
      <Route path="/training/:slug" element={<TrainingStaffRoute><p>Staff situation content</p></TrainingStaffRoute>} />
    </Routes>
  </MemoryRouter>,
);

describe("TrainingStaffRoute", () => {
  beforeEach(() => {
    access = { loading: false, isAuthenticated: false, canView: false, canEdit: false };
  });

  it.each(["/training", "/training/fly-ball"])("redirects signed-out visitors from %s to home", (path) => {
    renderTrainingRoute(path);

    expect(screen.getByRole("heading", { name: "CDBL Home" })).toBeInTheDocument();
    expect(screen.queryByText(/Staff (training|situation) content/)).not.toBeInTheDocument();
  });

  it("redirects a signed-in family account without staff training access", () => {
    access = { loading: false, isAuthenticated: true, canView: true, canEdit: false };
    renderTrainingRoute("/training");

    expect(screen.getByRole("heading", { name: "CDBL Home" })).toBeInTheDocument();
    expect(screen.queryByText("Staff training content")).not.toBeInTheDocument();
  });

  it.each(["/training", "/training/fly-ball"])("keeps %s available to training staff", (path) => {
    access = { loading: false, isAuthenticated: true, canView: true, canEdit: true };
    renderTrainingRoute(path);

    expect(screen.getByText(/Staff (training|situation) content/)).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "CDBL Home" })).not.toBeInTheDocument();
  });
});
