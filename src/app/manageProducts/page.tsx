import ProductCList from "@/components/ProductCList";
import ProductManager from "@/components//ProductManager";
import TopBar from "@/components/TopBar";
import { CartProvider } from "@/lib/CartContext";

export default function Home() {
  return (
    <CartProvider>
      <div className="flex min-h-screen items-center bg-zinc-50 font-sans dark:bg-black">
        <main className="flex min-h-screen w-full max-w-full flex-col bg-white dark:bg-black sm:items-start">
          {/* com */}
          <TopBar barLocation="products" />
          <ProductManager />
        </main>
      </div>
    </CartProvider>
  );
}
