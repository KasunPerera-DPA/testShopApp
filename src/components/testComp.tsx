import { auth0 } from "@/lib/auth0";
import LoginButton from "@/components/LoginButton";
import LogoutButton from "@/components/LogoutButton";
import Profile from "@/components/Profile";
import { FunctionComponent } from "react";

interface testProps {
  prodID: string;
  prodName: string;
  prodPrice: number;
  prodImage: string;
}

export const TestProdCardNew: FunctionComponent = () => {
  return (
    <div className="w-full h-screen fixed top-0 right-0 bg-gray-600/75 z-20 p-50 pt-10 overflow-y-auto">
      <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
        {/* Header Section */}
        <div className="bg-white px-6 py-4 border-b border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800">Order Summary</h2>
        </div>

        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center">
            <span className="w-2 h-6 bg-lime-500 rounded-full mr-2"></span>
            Order Items
          </h3>

          {/* Items Table */}
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="py-3 font-semibold text-gray-600">Item</th>
                  <th className="py-3 font-semibold text-gray-600 text-center">
                    Quantity
                  </th>
                  <th className="py-3 font-semibold text-gray-600 text-right">
                    Unit Price
                  </th>
                  <th className="py-3 font-semibold text-gray-600 text-right">
                    Subtotal
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                <tr className="hover:bg-gray-50/50">
                  <td className="py-4 text-gray-800 font-medium">miniTerra</td>
                  <td className="py-4 text-gray-600 text-center">1</td>
                  <td className="py-4 text-gray-600 text-right">$850.00</td>
                  <td className="py-4 text-gray-900 font-semibold text-right">
                    $850.00
                  </td>
                </tr>
                <tr className="hover:bg-gray-50/50">
                  <td className="py-4 text-gray-800 font-medium">Baymax</td>
                  <td className="py-4 text-gray-600 text-center">1</td>
                  <td className="py-4 text-gray-600 text-right">$35,000.00</td>
                  <td className="py-4 text-gray-900 font-semibold text-right">
                    $35,000.00
                  </td>
                </tr>
                {/* Additional items would be mapped here */}
              </tbody>
            </table>
          </div>

          {/* Total Section */}
          <div className="flex justify-end border-t border-gray-100 pt-4 mb-8">
            <div className="text-right">
              <span className="text-gray-500 text-sm uppercase tracking-wider font-bold">
                Total Amount
              </span>
              <div className="text-3xl font-extrabold text-lime-600">
                $35,854.00
              </div>
            </div>
          </div>

          {/* Delivery Section */}
          <div className="mb-8">
            <label
              htmlFor="dAddress"
              className="block text-sm font-bold text-gray-700 mb-2"
            >
              Delivery Address
            </label>
            <textarea
              id="dAddress"
              rows={3}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-lime-500 outline-none transition-all resize-none placeholder:text-gray-400"
              placeholder="Please enter your full delivery address here..."
            ></textarea>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 justify-end">
            <button
              type="button"
              className="px-6 py-2 border-2 border-gray-300 text-gray-600 font-bold rounded-lg hover:bg-gray-50 transition-all cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              className="px-8 py-2 bg-lime-500 hover:bg-lime-600 text-white font-bold rounded-lg shadow-lg shadow-lime-200 transition-all cursor-pointer"
            >
              Submit Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const TestProdCard: FunctionComponent = () => {
  return (
    <div>
      <div className="">
        <h2>Order Summary</h2>
      </div>
      <div>
        <h2>Order Items :</h2>
        <table>
          <thead>
            <tr>
              <th> Item </th>
              <th> Quantity </th>
              <th> Unit Price </th>
              <th> Subtotal </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td> miniTerra </td>
              <td> 1 </td>
              <td> $850.00 </td>
              <td> $850.00 </td>
            </tr>
            <tr>
              <td> Baymax </td>
              <td> 1 </td>
              <td> $35000.00 </td>
              <td> $35000.00 </td>
            </tr>
            <tr>
              <td> ddd </td>
              <td> 1 </td>
              <td> $2.00 </td>
              <td> $2.00 </td>
            </tr>
            <tr>
              <td> ddd </td>
              <td> 1 </td>
              <td> $2.00 </td>
              <td> $2.00 </td>
            </tr>
          </tbody>
        </table>
        <h2>Order Total : $35854.00</h2>
        <h2>Delivery Address :</h2>
        <textarea
          id="dAddress"
          placeholder="Please insert delivery address here"
        ></textarea>
        <div>
          <button type="button">Cancel</button>
          <button type="button">Submit </button>
        </div>
      </div>
    </div>
  );
};
/*
export async function TestComp() {
  const session = await auth0.getSession();
  const user = session?.user;

  return (
    <div className="app-container">
      <div className="main-card-wrapper">
        <img
          src="https://cdn.auth0.com/quantum-assets/dist/latest/logos/auth0/auth0-lockup-en-ondark.png"
          alt="Auth0 Logo"
          className="auth0-logo"
        />
        <h1 className="main-title">Next.js + Auth0</h1>

        <div className="action-card">
          {user ? (
            <div className="logged-in-section">
              <p className="logged-in-message">✅ Successfully logged in!</p>
              <Profile />
              <LogoutButton />
            </div>
          ) : (
            <>
              <p className="action-text">
                Welcome! Please log in to access your protected content.
              </p>
              <LoginButton />
            </>
          )}
        </div>
      </div>
    </div>
  );
}*/
