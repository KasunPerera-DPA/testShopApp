import ProductCList from "@/components/ProductCList";
import TopBar from "@/components/TopBar";
import Header from "@/components/SiteHeader";
import { CartProvider } from "@/lib/CartContext";

export default function Home() {
  return (
    <CartProvider>
      <div className="flex min-h-screen items-center bg-zinc-50 font-sans dark:bg-black">
        <main className="flex min-h-screen w-full max-w-full flex-col py-16 px-16 bg-white dark:bg-black sm:items-start">
          {/* com */}
          <TopBar barLocation="" />
          <div className="flex flex-col gap-4 text-base font-medium sm:flex-row background-red-500">
            ---------------------------------------------------------------------------------------------
          </div>
          <ProductCList />
        </main>
      </div>
    </CartProvider>
  );
}
