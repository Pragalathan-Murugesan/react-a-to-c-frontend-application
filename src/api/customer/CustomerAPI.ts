import apiClient from "../ApiClient";

export const CustomerApi = {

  fetchAllFarmerProducts: async (endpoint: string, token: string, farmerEmailId: string) => {
    try
    {
      const response = await apiClient.get(`${endpoint}?farmerEmailId=${farmerEmailId}`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
      });
      return response;
    } catch (error: any)
    {
      throw handleApiError(error);
    }
  },

  deleteProduct: async (endpoint: string, productId: number, farmerId: number, token: string) => {
    try
    {
      const response = await apiClient.delete(`${endpoint}?productId=${productId}&&farmerId=${farmerId}`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
      });
      return response;
    } catch (error: any)
    {
      throw handleApiError(error);
    }
  },
  customerSignUp: async (endpoint: string, body: any) => {
  try {
    const response = await apiClient.post(endpoint, body, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response;
  } catch (error: any) {
    throw handleApiError(error);
  }
},
  customerSignIn: async (endpoint: string, body: any) => {
  try {
    const response = await apiClient.post(endpoint, body, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response;
  } catch (error: any) {
    throw handleApiError(error);
  }
},
  updateProduct: async (endpoint: string, formData: FormData, token: string) => {
    try
    {
      const response = await apiClient.put(endpoint, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });
      return response;
    } catch (error: any)
    {
      throw handleApiError(error);
    }
  },
  fetchAllProducts: async (endpoint: string, token: string,category:string
  ) => {
    try
    {
      const response = await apiClient.get(`${endpoint}?category=${category}`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
      });
      return response;
    } catch (error: any)
    {
      throw handleApiError(error);
    }
  },

    updateCustomerProfile: async (endpoint: string, formData: any, token: string) => {
    try
    {
      const response = await apiClient.put(endpoint, formData, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      return response;
    } catch (error: any)
    {
      throw handleApiError(error);
    }
  },
    fetchAllCustomerProfile: async (endpoint: string, token: string,customerEmailId:string
  ) => {
    try
    {
      const response = await apiClient.get(`${endpoint}?customerEmailId=${customerEmailId}`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
      });
      return response;
    } catch (error: any)
    {
      throw handleApiError(error);
    }
  },
};
// Shared error handler
function handleApiError(error: any) {
  if (error.response && error.response.data)
  {
    const data = error.response.data;
    if (data.status === "validation_error" && data.errorMessage)
    {
      const validationErrors = data.errorMessage;
      console.error("Validation Errors:", validationErrors);
      const messages = Object.values(validationErrors).join(", ");
      throw new Error(messages);
    } else
    {
      const message = data.message || data.error || "Unknown error";
      throw new Error(message);
    }
  } else
  {
    throw new Error(error.message || "Unexpected error occurred");
  }
}