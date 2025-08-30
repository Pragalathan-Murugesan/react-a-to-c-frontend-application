import apiClient from "../ApiClient";

export const AdminApi = {

  fetchPendingFarmerAccounts: async (endpoint: string, token: string,status:string) => {
  try {
    const response = await apiClient.get( `${endpoint}?status=${status}`, {
      headers: { 
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}` 
      },
    });

    return response;
  } catch (error: any) {
      throw handleApiError(error);
  }
},

 deleteFarmerAccounts: async (endpoint: string, token: string,farmerId:number) => {
  try {
    const response = await apiClient.delete( `${endpoint}?farmerId=${farmerId}`, {
      headers: { 
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}` 
      },
    });

    return response;
  } catch (error: any) {
      throw handleApiError(error);
  }
},

updateFarmerStatus: async (
    endpoint: string,
    farmerId: number,
    status: string,
    reason: string,
    token: string
  ) => {
    try {
      const response = await apiClient.put(
        `${endpoint}?farmerId=${farmerId}&status=${status}&reason=${reason}`,
        {},
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response;
    } catch (error: any) {
      throw handleApiError(error);
    }
  },


};

// Shared error handler
function handleApiError(error: any) {
  if (error.response && error.response.data) {
    const data = error.response.data;
    if (data.status === "validation_error" && data.errorMessage) {
      const validationErrors = data.errorMessage;
      console.error("Validation Errors:", validationErrors);
      const messages = Object.values(validationErrors).join(", ");
      throw new Error(messages);
    } else {
      const message = data.message || data.error || "Unknown error";
      throw new Error(message);
    }
  } else {
    throw new Error(error.message || "Unexpected error occurred");
  }
}
