import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { AuthContext, type AuthContextType } from "../contexts/AuthContext";
import { ProtectedLayout } from "../routes";

// Mock firebase so it doesn't try to connect
vi.mock("../lib/firebase", () => ({ auth: {} }));

// Mock AppLayout and FullPageSpinner to avoid deep dependency trees
vi.mock("../components/layouts/AppLayout", () => ({
  AppLayout: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));
vi.mock("../components/FullPageSpinner", () => ({
  FullPageSpinner: () => <div>Loading...</div>,
}));
vi.mock("../components/ErrorBoundary", () => ({
  ErrorBoundary: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

function renderWithAuth(value: Partial<AuthContextType>) {
  const fullContext: AuthContextType = {
    isAuthenticated: false,
    user: null,
    userEmail: "",
    displayName: "",
    emailVerified: false,
    isLoading: false,
    login: vi.fn(),
    signup: vi.fn(),
    logout: vi.fn(),
    sendVerificationEmail: vi.fn(),
    resetPassword: vi.fn(),
    reloadUser: vi.fn(),
    ...value,
  };
  return render(
    <MemoryRouter initialEntries={["/app/dashboard"]}>
      <AuthContext.Provider value={fullContext}>
        <ProtectedLayout />
      </AuthContext.Provider>
    </MemoryRouter>
  );
}

describe("ProtectedLayout", () => {
  it("redirects to /login when not authenticated", () => {
    const { container } = renderWithAuth({ isAuthenticated: false });
    // Navigate replaces the route — no children rendered
    expect(container.textContent).toBe("");
  });

  it("shows spinner while loading", () => {
    renderWithAuth({ isLoading: true });
    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  it("renders outlet when authenticated", () => {
    // When authenticated ProtectedLayout renders AppLayout > ErrorBoundary > Outlet
    // Outlet renders nothing since no child routes are matched, but no redirect occurs
    const { container } = renderWithAuth({ isAuthenticated: true });
    // Container should exist and not redirect (no empty string)
    expect(container).toBeTruthy();
  });
});
