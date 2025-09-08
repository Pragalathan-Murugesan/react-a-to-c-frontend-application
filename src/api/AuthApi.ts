import apiClient from "../api/ApiClient";

export const AuthApi = {
  signUp: async (endpoint: string, formData: FormData) => {
    try {
      const response = await apiClient.post(endpoint, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return response;
    } catch (error: any) {
      throw handleApiError(error);
    }
  },

  login: async (endpoint: string, emailId: string, password: string,role:string) => {
    try {
      const payload = { emailId, password, role};
      const response = await apiClient.post(endpoint, payload, {
        headers: { "Content-Type": "application/json" },
      });
      return response;
    } catch (error: any) {
      throw handleApiError(error);
    }
  },
 fetchFarmerStatus: async (endpoint: string, emailId: string, role: string) => {
  try {
    const response = await apiClient.get(
      `${endpoint}?farmerEmailId=${encodeURIComponent(emailId)}&role=${encodeURIComponent(role)}`,
      {
        headers: { "Content-Type": "application/json" },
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
