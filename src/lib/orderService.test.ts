import { getOrders } from "./orderService";
import axios from "axios";

// 1. Mock the axios module
jest.mock("axios");
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe("orderService - getOrders", () => {
  const mockToken = "fake-jwt-token";
  const mockData = [
    { orderId: "1", deliveryaddress: "123 Main St", billTotal: 100 },
    { orderId: "2", deliveryaddress: "456 Oak Ave", billTotal: 200 },
  ];

  afterEach(() => {
    jest.clearAllMocks(); // Resets call counts between tests
  });

  it("should return orders when a valid token is provided", async () => {
    // Arrange: Mock a successful axios response
    mockedAxios.create.mockReturnThis(); // Handles the axios.create() call
    mockedAxios.get.mockResolvedValueOnce({ data: mockData });

    // Act
    const result = await getOrders(mockToken);

    // Assert
    expect(result).toEqual(mockData);
    expect(result).toHaveLength(2);
  });

  it("should return null if no token is provided", async () => {
    // Act
    const result = await getOrders(undefined);

    // Assert
    expect(result).toBeNull();
    // Verify that axios.get was NOT called
    expect(mockedAxios.get).not.toHaveBeenCalled();
  });

  it("should throw a descriptive error when the API fails", async () => {
    // Arrange: Mock an axios error structure
    const errorMessage = "Network Error";
    mockedAxios.get.mockRejectedValueOnce({
      response: { data: { title: "Custom Backend Error" } },
      message: errorMessage,
    });

    // Act & Assert
    await expect(getOrders(mockToken)).rejects.toThrow("Custom Backend Error");
  });
});
