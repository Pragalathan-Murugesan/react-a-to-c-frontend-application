const ApiEndpoints = {
  BASE_URL: process.env.REACT_APP_BASE_URL || "http://localhost:8084/api",

  //Admin
  ADMIN_LOGIN:"/admin/login",
  ADMIN_FETCH_PENDING_ACCOUNT_PROFILE:"/admin/access/fetch/farmer/pending/account",
  CHANGE_FARMER_STATUS:"/admin/access/approve/farmer/pending/account",
  ADMIN_DELETE_FARMER_ACCOUNT_PROFILE:"/admin/access/delete/farmer/account",

  FARMER : "FARMER",
  CUSTOMER : "CUSTOMER",
  ADMIN : "ADMIN",

  // Auth
  SIGNUP: "/farmer/signup",
  LOGIN: "/farmer/login",
  FARMER_STATUS: "/farmer/fetch/status",
  FETCH_ALL_FARMER_PRODUCT :"/farmer/access/fetch/all/product",
  FETCH_FARMER_PROFILE : "/farmer/access/fetch",
  UPDATE_FARMER_PRODUCT : "/farmer/access/update/product",
  PRODUCT_DELETE:"/farmer/access/delete/product",
  // Dashboard
  DASHBOARD_DATA: "/dashboard/data",

  //Customer
  CUSTOMER_SIGNUP: "/customer/signup",
  CUSTOMER_LOGIN: "/customer/login",
  CUSTOMER_DASHBOARD:"/customer/access/fetch/all/product",
  CUSTOMER_PROFILE :"/customer/access/fetch/customer",
  CUSTOMER_UPDATE : "customer/access/update/customer",
  // CUSTOMER_DASHBOARD: "/customer/login",

  // Products
  ADD_PRODUCT: "/farmer/access/add/product",
  UPDATE_PRODUCT: "/product/update",
  DELETE_PRODUCT: "/product/delete",
};

export default ApiEndpoints;
