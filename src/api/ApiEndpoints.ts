const ApiEndpoints = {
  BASE_URL: process.env.REACT_APP_BASE_URL || "http://localhost:8084/api",

  //Admin
  ADMIN_LOGIN:"/admin/login",
  ADMIN_FETCH_PENDING_ACCOUNT_PROFILE:"/admin/access/fetch/farmer/pending/account",
  CHANGE_FARMER_STATUS:"/admin/access/approve/farmer/pending/account",
  ADMIN_DELETE_FARMER_ACCOUNT_PROFILE:"/admin/access/delete/farmer/account",

  // Auth
  SIGNUP: "/farmer/signup",
  LOGIN: "/farmer/login",
  FARMER_STATUS: "/farmer/fetch/status",
  // Dashboard
  DASHBOARD_DATA: "/dashboard/data",

  // Products
  ADD_PRODUCT: "/product/add",
  UPDATE_PRODUCT: "/product/update",
  DELETE_PRODUCT: "/product/delete",
};

export default ApiEndpoints;
