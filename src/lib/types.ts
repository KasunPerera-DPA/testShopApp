export interface ProductsDto {
  prodId: string;
  prodName: string;
  prodImage: string;
  prodPrice: number;
}

export interface OrdersDto {
  orderId: string;
  userId: string | undefined;
  orderDate: string;
  deliveryaddress: string;
  billTotal: number;
  isActive: boolean;
}

//to be used in run as transacton -> unit of work
export interface OrdersDtoAtomic {
  orderId: string;
  userId: string | undefined;
  orderDate: string;
  deliveryaddress: string;
  billTotal: number;
  isActive: boolean;
  orderItems: OrderItemsDto[];
}

export interface OrderItemsDto {
  orderId: string;
  prodId: string;
  prodName: string;
  quantity: number;
  unitprice: number;
  isActive: boolean;
}

// 1. Define the shape of a single product/cart item
export interface CartItem {
  id: string;
  name: string;
  price: number; // Stored in dollars/euros, etc.
  quantity: number;
}

// 2. Define the shape of the Context's state and actions
export interface CartContextType {
  cartItems: CartItem[];
  cartCount: number;
  cartTotal: number;
  detailedView: boolean;
  orderView: boolean;
  addItemToCart: (product: Omit<CartItem, "quantity">) => void;
  removeItemFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  showHideDetails: (currentStatus: boolean) => void;
  showHideOrder: (currentStatus: boolean) => void;
  clearCart: () => void;
}

export interface OrderData {
  orderId: string;
  userId: string | undefined;
  orderDate: string;
  deliveryaddress: string;
  billTotal: number;
  isActive: boolean;
}

export interface OrderItemData {
  orderId: string;
  prodId: string;
  prodName: string;
  quantity: number;
  unitprice: number;
  isActive: boolean;
}

export interface OrderSummeryProps {
  viewMode: "view" | "submit";
  orderToView?: OrderData;
  orderItemsToView?: OrderItemData[];
}

export interface productFormData {
  productId: string;
  productName: string;
  productPrice: string;
  productImage: File | null; // The File object for upload
}

export interface ProductFormProps {
  itemToEdit?: productFormData;
  itemAction: string;
  finalAction: () => void;
}
