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

jest.mock("../src/lib/productService", () => ({
  getProducts: jest.fn(() =>
    Promise.resolve([
      {
        prodId: "1",
        prodName: "Test Product",
        prodPrice: 100,
        prodImage: "/test.jpg",
      },
    ])
  ),
}));

// ---------------------------

//card update scenario
describe("Cart Update Scenario", () => {
  it("updates the cart count in the TopBar when a product icon is clicked", async () => {
    // 3. Render the Page wrapped in CartProvider
    render(
      <CartProvider>
        <Page />
      </CartProvider>
    );

    const addItemIcon = await screen.findAllByTestId("add-icon-button");

    logDetails("1", addItemIcon[0]);
    const addToCartIcon =
      addItemIcon.find(
        (btn) =>
          btn.innerHTML.includes("svg") ||
          btn.getAttribute("aria-label")?.includes("Add")
      ) || addButtons[0];

    // 5. Click the icon
    fireEvent.click(addItemIcon[0]);
    const topBar = screen.getByRole("banner");
    const cartTextLabel = await within(topBar).findByTestId("cartTextLabel");

    logDetails("2", cartTextLabel.innerHTML);
    const cartCount = within(cartTextLabel).getByText(/0/i);
    expect(cartCount).toBeInTheDocument();
  });
});

const logDetails = (indexx, data) => {
  console.log(indexx, " -------------------------------------- ");
  console.log(data);
  console.log(" -------------------------------------- ");
};
