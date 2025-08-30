import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

export const signupCustomer = async (payload: {
  firstName: string;
  lastName: string;
  emailId: string;
  mobileNumber: string;
  password: string;
  age: number;
  role: string;
  farmerType: string;
  pattaOrChittaImageUrl: File;
  addressProofImageUrl: File;
  geoStromFarmingLandImageUrl: File;
}) => {
  const formData = new FormData();
Object.entries(payload).forEach(([key, value]) => {
  if (value !== null && value !== undefined) {
    if (typeof value === "number") {
      formData.append(key, value.toString());
    } else {
      formData.append(key, value as string | Blob);
    }
  }
});


  return axios.post(`${API_BASE_URL}/customer/signup`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};
