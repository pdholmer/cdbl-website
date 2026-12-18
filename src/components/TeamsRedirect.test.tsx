import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { TeamsRedirect } from "./TeamsRedirect";

describe("TeamsRedirect", () => {
  it("redirects /teams to the current In-House teams page", () => {
    render(
      <MemoryRouter initialEntries={["/teams"]}>
        <Routes>
          <Route path="/teams" element={<TeamsRedirect />} />
          <Route path="/in-house/teams" element={<h1>In-House Teams & Divisions</h1>} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { name: "In-House Teams & Divisions" })).toBeInTheDocument();
    expect(screen.queryByText("Page Unavailable")).not.toBeInTheDocument();
  });
});
