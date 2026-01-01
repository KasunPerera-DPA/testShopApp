import "@testing-library/jest-dom";
import { CartProvider } from "@/lib/CartContext";
import Page from "../src/app/page";
import { render, screen, fireEvent, within } from "@testing-library/react";

// Mock Next.js navigation
jest.mock("next/navigation", () => ({
  useSearchParams: () => ({
    get: jest.fn((key) => {
      if (key === "status") return "success"; // You can simulate '?status=success'
      return null;
    }),
  }),
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    prefetch: jest.fn(),
  }),
  usePathname: () => "/",
}));

jest.mock("@auth0/nextjs-auth0/client", () => ({
  useUser: () => ({
    user: { name: "Test User", email: "test@example.com" },
    error: null,
    isLoading: false,
  }),
  UserProvider: ({ children }) => <div>{children}</div>,
}));
// ---------------------------

// initial test to check just page loads
describe("Page", () => {
  it("renders a heading", () => {
    render(
      <CartProvider>
        <Page />
      </CartProvider>
    );

    const heading = screen.getByRole("heading", { level: 1 });

    expect(heading).toBeInTheDocument();
  });
});
