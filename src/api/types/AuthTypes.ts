export interface FarmerSignupPayload {
  firstName: string;
  lastName: string;
  emailId: string;
  mobileNumber: string;
  password: string;
  age: number;
  role: string;
  farmerType: string;
  pattaOrChittaImageUrl: File;         // file upload
  addressProofImageUrl: File;          // file upload
  geoStromFarmingLandImageUrl: File;   // file upload
}

export interface FarmerLoginPayload {
  emailId: string;
  password: string;
}
