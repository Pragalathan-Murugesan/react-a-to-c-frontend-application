import React, { useEffect, useState } from "react";
import styles from "../../styles/farmer/FarmerDashboard.module.css";
import logo from "../../assets/logo-removebg-preview.png";
import { useNavigate } from "react-router-dom";
import { AppConstants } from "../../constants/appConstants";
import ApiEndpoints from "../../api/ApiEndpoints";
import { FarmerApi } from "../../api/farmer/FarmerAPI";
import { toast } from "react-toastify";
import { Eye } from "lucide-react";
import VerificationStatus from "./VerificationStatus";
import CircularProgress from "@mui/material/CircularProgress";
import { storage } from "../../utils/storage";
interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
  weight: string;
  soldCount: number;
  category: string;
  description: string;
  imageUrl: string;
  // imageUrl: File | null;


}

interface AddProduct {
  name: string;
  description: string;
  price: number;
  quantity: number;
  category: string;
  imageUrl: string;
}
interface FarmerProfile {
  id: number;
  firstName: string;
  lastName: string;
  emailId: string;
  status: string;
  mobileNumber: string;
  addressProofImageUrl: string;
  pattaOrChittaImageUrl: string;
  geoStromFarmingLandImageUrl: string;
  age: number;
}

interface Order {
  id: number;
  customer: string;
  product: string;
  qty: number;
  status: string;
  date: string;
}

interface Delivery {
  id: number;
  orderId: number;
  customer: string;
  address: string;
  status: string;
  estimatedDelivery: string;
}

const FarmerDashboard: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [showAddProductModal, setShowAddProductModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [farmerProfile, setFarmerProfile] = useState<FarmerProfile | null>(null);
  const [viewingProduct, setViewingProduct] = useState<Product | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);
  const [newProduct, setNewProduct] = useState<{
    name: string;
    price: number;
    quantity: number;
    weight: string;
    soldCount: number;
    category: string;
    description: string;
    imageUrl: File | null;
  }>({
    name: "",
    price: 0,
    quantity: 0,
    weight: "",
    soldCount: 0,
    category: "",
    description: "",
    imageUrl: null,
  });
  const [showDeleteConfirm, setshowDeleteConfirm] = useState(false);

  const [showUpdateProductModal, setShowUpdateProductModal] = useState(false);

  const [updateProduct, setUpdateProduct] = useState<{
    id: number;
    name: string;
    price: number;
    quantity: number;
    weight: string;
    category: string;
    description: string;
    imageUrl: File | null; // 👈 allow both
  }>({
    id: 0,
    name: "",
    price: 0,
    quantity: 0,
    weight: "",
    category: "",
    description: "",
    imageUrl: null,
  });


  const [errors, setErrors] = useState({
    name: "",
    price: "",
    quantity: "",
    weight: "",
    category: "",
    description: "",
    imageUrl: "",
  });


  // Pagination states
  const [currentProductPage, setCurrentProductPage] = useState(1);
  const [currentOrderPage, setCurrentOrderPage] = useState(1);
  const [currentDeliveryPage, setCurrentDeliveryPage] = useState(1);
  const [itemsPerPage] = useState(8);
  const [storageToken, setStorageToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [farmerEmailId, setFarmerEmailId] = useState("");  // Animation state
  const [animateContent, setAnimateContent] = useState(false);
  const fetchFarmerProfile = async () => {
    try
    {
      setFarmerEmailId(String(storage.getEmail()))
      setLoading(true);
      const token = String(storage.getToken());
      setStorageToken(token);
      const response = await FarmerApi.fetchAllFarmerProducts(
        ApiEndpoints.FETCH_FARMER_PROFILE,
        token,
        String(storage.getEmail())
      );

      if (response?.data?.data)
      {
        const farmer: FarmerProfile = {
          id: response.data.data.id,
          firstName: response.data.data.firstName,
          lastName: response.data.data.lastName,
          emailId: response.data.data.emailId,
          status: response.data.data.status,
          mobileNumber: response.data.data.mobileNumber,
          age: response.data.data.age,
          pattaOrChittaImageUrl: response.data.data.pattaOrChittaImageUrl,
          addressProofImageUrl: response.data.data.addressProofImageUrl,
          geoStromFarmingLandImageUrl: response.data.data.geoStromFarmingLandImageUrl
        };
        setFarmerProfile(farmer)
      }
    } catch (error: any)
    {
      // toast.error(error.message);
    } finally
    {
      setLoading(false);
    }
  };

  const fetchFarmersProducts = async () => {
    try
    {
      setLoading(true);
      const token = String(storage.getToken());
      setStorageToken(token);

      const response = await FarmerApi.fetchAllFarmerProducts(
        ApiEndpoints.FETCH_ALL_FARMER_PRODUCT,
        token,
        String(storage.getEmail())
      );

      if (response?.data?.data)
      {
        const farmerProducts: Product[] = response.data.data.map((f: any) => ({
          id: f.id,
          name: f.name,
          description: f.description,
          price: f.price,
          quantity: f.quantity,
          category: f.category,
          soldCount: f.soldCount,
          weight: f.weight,
          imageUrl: f.imageUrl,
          isActive: f.isActive,

        }));
        setProducts(farmerProducts);
      }
    } catch (error: any)
    {
      setProducts([])
      setViewingProduct(null)
      // toast.error(error.message);
    } finally
    {
      setLoading(false);
    }
  };
  // Initialize with mock data
  useEffect(() => {
    fetchFarmerProfile();
    fetchFarmersProducts();
    // Mock Products

    // Mock Orders
    const mockOrders: Order[] = [
      { id: 101, customer: "Alice", product: "Tomato", qty: 5, status: "Pending", date: "2023-06-15" },
      { id: 102, customer: "Bob", product: "Carrot", qty: 10, status: "Completed", date: "2023-06-14" },
      { id: 103, customer: "Charlie", product: "Mango", qty: 2, status: "Ready to Pickup", date: "2023-06-16" },
      { id: 104, customer: "David", product: "Spinach", qty: 3, status: "Pending", date: "2023-06-13" },
      { id: 105, customer: "Eva", product: "Potato", qty: 7, status: "Completed", date: "2023-06-12" },
      { id: 106, customer: "Frank", product: "Apple", qty: 4, status: "Pending", date: "2023-06-17" },
      { id: 107, customer: "Grace", product: "Cucumber", qty: 6, status: "Ready to Pickup", date: "2023-06-18" },
      { id: 108, customer: "Henry", product: "Strawberry", qty: 3, status: "Pending", date: "2023-06-19" },
      { id: 109, customer: "Ivy", product: "Onion", qty: 8, status: "Completed", date: "2023-06-20" },
      { id: 110, customer: "Jack", product: "Broccoli", qty: 2, status: "Pending", date: "2023-06-21" },
    ];

    // Mock Deliveries
    const mockDeliveries: Delivery[] = [
      { id: 1, orderId: 101, customer: "Alice", address: "123 Main St", status: "Scheduled", estimatedDelivery: "2023-06-17" },
      { id: 2, orderId: 102, customer: "Bob", address: "456 Oak Ave", status: "Delivered", estimatedDelivery: "2023-06-15" },
      { id: 3, orderId: 103, customer: "Charlie", address: "789 Pine Rd", status: "Out for Delivery", estimatedDelivery: "2023-06-16" },
      { id: 4, orderId: 104, customer: "David", address: "321 Elm St", status: "Scheduled", estimatedDelivery: "2023-06-18" },
      { id: 5, orderId: 105, customer: "Eva", address: "654 Maple Ave", status: "Delivered", estimatedDelivery: "2023-06-13" },
      { id: 6, orderId: 106, customer: "Frank", address: "987 Cedar Rd", status: "Out for Delivery", estimatedDelivery: "2023-06-19" },
      { id: 7, orderId: 107, customer: "Grace", address: "147 Birch Ln", status: "Scheduled", estimatedDelivery: "2023-06-20" },
      { id: 8, orderId: 108, customer: "Henry", address: "258 Walnut St", status: "Delivered", estimatedDelivery: "2023-06-21" },
      { id: 9, orderId: 109, customer: "Ivy", address: "369 Spruce Ave", status: "Out for Delivery", estimatedDelivery: "2023-06-22" },
      { id: 10, orderId: 110, customer: "Jack", address: "741 Oak Ln", status: "Scheduled", estimatedDelivery: "2023-06-23" },
    ];

    // setProducts(mockProducts);
    setOrders(mockOrders);
    setDeliveries(mockDeliveries);
  }, []);
  const [buttonLoading, setButtonLoading] = useState(false);

  // Pagination logic
  const indexOfLastProduct = currentProductPage * itemsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - itemsPerPage;
  const currentProducts = products.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalProductPages = Math.ceil(products.length / itemsPerPage);

  const indexOfLastOrder = currentOrderPage * itemsPerPage;
  const indexOfFirstOrder = indexOfLastOrder - itemsPerPage;
  const currentOrders = orders.slice(indexOfFirstOrder, indexOfLastOrder);
  const totalOrderPages = Math.ceil(orders.length / itemsPerPage);

  const indexOfLastDelivery = currentDeliveryPage * itemsPerPage;
  const indexOfFirstDelivery = indexOfLastDelivery - itemsPerPage;
  const currentDeliveries = deliveries.slice(indexOfFirstDelivery, indexOfLastDelivery);
  const totalDeliveryPages = Math.ceil(deliveries.length / itemsPerPage);

  // Change page
  const paginateProducts = (pageNumber: number) => setCurrentProductPage(pageNumber);
  const paginateOrders = (pageNumber: number) => setCurrentOrderPage(pageNumber);
  const paginateDeliveries = (pageNumber: number) => setCurrentDeliveryPage(pageNumber);

  const checkExpiration = () => {
    const expiredTime = Number(storage.getExpiredTime());
    const role = storage.getRole();
const now = Math.floor(Date.now() / 1000); 
    console.log("expiredTime "+expiredTime+" "+now+role)

    if (role !== null && role !== undefined){
      if (role === AppConstants.FARMER)
      {
        if (now > expiredTime)
        {
          navigate(AppConstants.FARMER_LOGIN_ENDPOINT);
        }
      } else if (role === AppConstants.ADMIN) {
        if (now > expiredTime)
        {
          navigate(AppConstants.ADMIN_LOGIN_ENDPOINT);
        }
         } else if (role === AppConstants.CUSTOMER){
              if (now < expiredTime ){
              navigate(AppConstants.CUSTOMER_LOGIN_ENDPOINT);
              }else{
              navigate(AppConstants.CUSTOMER_DASHBOARD_ENDPOINT);
              }
            }
    } else{
      storage.clearAll();
      navigate(AppConstants.LANDING);
    }
  };

  useEffect(() => {
    checkExpiration();
  }, []);

  // Animation effect when menu changes
  useEffect(() => {
    setAnimateContent(true);
    const timer = setTimeout(() => {
      setAnimateContent(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [activeMenu]);

  const logout = () => {
    storage.clearAll();
    navigate("/");
  };

  const stats = [
    { label: "Total Products", value: products.length },
    { label: "Pending Orders", value: orders.filter(o => o.status === "Pending").length },
    { label: "Ready to Pickup", value: orders.filter(o => o.status === "Ready to Pickup").length },
    { label: "Completed Orders", value: orders.filter(o => o.status === "Completed").length },
  ];
  const deleteProduct = async (productId: number, farmerId: number) => {
    try
    {
      console.log("farmerId " + farmerId + " " + productId)
      if (!productId && !farmerId)
      {
        toast.error("Error deleting product");
      } else
      {
        setButtonLoading(true);
        const response = await FarmerApi.deleteProduct(ApiEndpoints.PRODUCT_DELETE, productId, farmerId, storageToken);
        setButtonLoading(false);
        fetchFarmersProducts();
        // Reset form
        toast.success("Product deleted successful!");
        setshowDeleteConfirm(false);
        setUpdateProduct({
          id: 0,
          name: "",
          price: 0,
          weight: "",
          quantity: 0,
          category: "",
          description: "",
          imageUrl: null,
        });

      }
    } catch (error: any)
    {
      setProducts([])
      setButtonLoading(false);
      toast.error(error.message || "Signup failed");
    }

  };
  const handleUpdateProduct = async () => {
    try
    {
      // e.preventDefault();
      const newErrors: any = {};
      if (!updateProduct.name.trim())
      {
        updateProduct.name = "Product name is required";
      }
      if (!updateProduct.price || Number(updateProduct.price) <= 0)
      {
        newErrors.price = "Price must be greater than 0";
      }
      if (!updateProduct.quantity || Number(updateProduct.quantity) <= 0)
      {
        newErrors.quantity = "Quantity must be greater than 0";
      }
      if (!updateProduct.category)
      {
        newErrors.category = "Please select a category";
      }
      if (!updateProduct.description.trim())
      {
        newErrors.description = "Description is required";
      }
      // if (!updateProduct.imageUrl)
      // {
      //   newErrors.imageUrl = "Please upload a product image";
      // }
      console.log("newProduct.weight " + updateProduct.weight)
      if (!updateProduct.weight)
      {
        newErrors.description = "eight is required";
      }

      // If any errors, stop and set state
      if (Object.keys(newErrors).length > 0)
      {
        setErrors(newErrors);
        return;
      }

      // If valid, clear errors
      setErrors({
        name: "",
        price: "",
        quantity: "",
        category: "",
        weight: "",
        description: "",
        imageUrl: "",
      });
      const formData = new FormData();
      Object.entries(updateProduct).forEach(([key, value]) => {
        if (value !== null && value !== undefined)
        {
          formData.append(key, value as Blob | string);
        }
      });
      setButtonLoading(true);
      const response = await FarmerApi.updateProduct(ApiEndpoints.UPDATE_FARMER_PRODUCT, formData, storageToken);
      setButtonLoading(false);
      fetchFarmersProducts();
      // Reset form
      toast.success("Product updated successful!");
      setShowUpdateProductModal(false);
      setUpdateProduct({
        id: 0,
        name: "",
        price: 0,
        weight: "",
        quantity: 0,
        category: "",
        description: "",
        imageUrl: null,
      });

    } catch (error: any)
    {
      setButtonLoading(false);
      toast.error(error.message || "Signup failed");
    }
  };


  const handleAddProduct = async () => {
    try
    {
      // e.preventDefault();
      const newErrors: any = {};
      if (!newProduct.name.trim())
      {
        newErrors.name = "Product name is required";
      }
      if (!newProduct.price || Number(newProduct.price) <= 0)
      {
        newErrors.price = "Price must be greater than 0";
      }
      if (!newProduct.quantity || Number(newProduct.quantity) <= 0)
      {
        newErrors.quantity = "Quantity must be greater than 0";
      }
      if (!newProduct.category)
      {
        newErrors.category = "Please select a category";
      }
      if (!newProduct.description.trim())
      {
        newErrors.description = "Description is required";
      }
      if (!newProduct.imageUrl)
      {
        newErrors.imageUrl = "Please upload a product image";
      }
      console.log("newProduct.weight " + newProduct.weight)
      if (!newProduct.weight)
      {
        newErrors.description = "eight is required";
      }

      // If any errors, stop and set state
      if (Object.keys(newErrors).length > 0)
      {
        setErrors(newErrors);
        return;
      }

      // If valid, clear errors
      setErrors({
        name: "",
        price: "",
        quantity: "",
        category: "",
        weight: "",
        description: "",
        imageUrl: "",
      });
      const formData = new FormData();
      Object.entries(newProduct).forEach(([key, value]) => {
        if (value !== null && value !== undefined)
        {
          formData.append(key, value as Blob | string);
        }
      });
      setButtonLoading(true);
      const response = await FarmerApi.addNewProduct(ApiEndpoints.ADD_PRODUCT, formData, storageToken);
      setButtonLoading(false);
      fetchFarmersProducts();
      // Reset form
      toast.success("Product added successful!");
      setShowAddProductModal(false);
      setNewProduct({
        name: "",
        price: 0,
        weight: "",
        soldCount: 0,
        quantity: 0,
        category: "",
        description: "",
        imageUrl: null,
      });

    } catch (error: any)
    {
      setButtonLoading(false);
      toast.error(error.message || "Signup failed");
    }
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setUpdateProduct({
      id: product.id,
      name: product.name || "",
      weight: product.weight || "",
      price: product.price || 0,
      quantity: product.quantity || 0,
      category: product.category || "",
      description: product.description || "",
      imageUrl: null, // file input cannot be pre-filled
    });
    // setNewProduct({
    //   name: product.name,
    //   price: product.price,
    //   stock: product.stock,
    //   status: product.status,
    //   image: product.image,
    //   description: product.description,
    //   category: product.category
    // });
    setShowUpdateProductModal(true);
  };

  const handleDeleteProduct = (product: Product) => {
    setEditingProduct(product);
    setUpdateProduct({
      id: product.id,
      name: product.name || "",
      weight: product.weight || "",
      price: product.price || 0,
      quantity: product.quantity || 0,
      category: product.category || "",
      description: product.description || "",
      imageUrl: null, // file input cannot be pre-filled
    });
    setshowDeleteConfirm(true);

  };

  const handleViewProduct = (product: Product) => {
    setViewingProduct(product);
  };

  const closeViewModal = () => {
    setViewingProduct(null);
  };

  const updateOrderStatus = (orderId: number, newStatus: string) => {
    setOrders(orders.map(order =>
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  const updateDeliveryStatus = (deliveryId: number, newStatus: string) => {
    setDeliveries(deliveries.map(delivery =>
      delivery.id === deliveryId ? { ...delivery, status: newStatus } : delivery
    ));
  };

  // Farmer profile data (mock)


  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would save the updated profile to your backend
    setShowProfileModal(false);
    alert("Profile updated successfully!");
  };

  // Pagination component
  const Pagination = ({ currentPage, totalPages, paginate }: { currentPage: number, totalPages: number, paginate: (page: number) => void }) => {
    const pageNumbers = [];

    for (let i = 1; i <= totalPages; i++)
    {
      pageNumbers.push(i);
    }

    return (
      <div className={styles.pagination}>
        <button
          onClick={() => paginate(currentPage - 1)}
          disabled={currentPage === 1}
          className={styles.paginationButton}
        >
          &laquo; Prev
        </button>

        {pageNumbers.map(number => (
          <button
            key={number}
            onClick={() => paginate(number)}
            className={`${styles.paginationButton} ${currentPage === number ? styles.activePage : ''}`}
          >
            {number}
          </button>
        ))}

        <button
          onClick={() => paginate(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={styles.paginationButton}
        >
          Next &raquo;
        </button>
      </div>
    );
  };

  const renderDashboard = () => (
    <>
      <div className={styles.stats}>
        {stats.map((s, i) => (
          <div key={i} className={styles.statCard}>
            <p className={styles.statValue}>{s.value}</p>
            <p className={styles.statLabel}>{s.label}</p>
          </div>
        ))}
      </div>
      {currentProducts.length > 0 ? (
        <section className={styles.products}>
          <div className={styles.productsHeader}>
            <h2>My Products</h2>
            <button
              className={styles.btn}
              onClick={() => setShowAddProductModal(true)}
            >
              Add New Product
            </button>
          </div>

          <div className={styles.tableContainer}>
            <table className={styles.productsTable}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>SoldCount</th>
                  <th>Status</th>
                  <th>Weight</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentProducts.map((p) => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <img
                      src={p.imageUrl}
                      alt={p.name}
                      className={styles.productImg}
                    />                  <td>{p.name}</td>
                    <td>₹ {p.price.toFixed(2)}</td>
                    <td>{p.quantity}</td>
                    {/* <td>
                    <span className={styles.status}>{p.status}</span>
                  </td> */}
                    <td>{p.quantity}</td>

                    <td>

                      <span className={styles.status}>
                        {p.quantity <= 0
                          ? "Out of Stock"
                          : p.quantity < 7
                            ? "Low Stock"
                            : "Available"}
                      </span>
                    </td>
                    <td>{p.weight}</td>
                    <td className={styles.actions}>
                      <button
                        className={styles.icon}
                        onClick={() => handleViewProduct(p)}
                        title="View"
                      >
                        <Eye size={18} />
                      </button>
                      <button
                        className={styles.icon}
                        onClick={() => handleEditProduct(p)}
                        title="Edit"
                      >
                        ✏️
                      </button>
                      <button
                        className={styles.icon}
                        onClick={() => handleDeleteProduct(p)}
                        title="Delete"
                      >
                        🗑
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>


          {totalProductPages > 1 && (
            <Pagination
              currentPage={currentProductPage}
              totalPages={totalProductPages}
              paginate={paginateProducts}
            />
          )}


        </section>
      ) : (
        <section className={styles.products}>
          <div className={styles.productsHeader}>
            <h2>My Products</h2>
            <button
              className={styles.btn}
              onClick={() => setShowAddProductModal(true)}
            >
              Add New Product
            </button>
          </div>

          <div className={styles.noProducts}>
            <p>Products not found</p>
          </div>
        </section>
      )}

      <section className={styles.products}>
        <div className={styles.productsHeader}>
          <h2>Recent Orders</h2>
        </div>

        <div className={styles.tableContainer}>
          <table className={styles.productsTable}>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Qty</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentOrders.map((o) => (
                <tr key={o.id}>
                  <td>{o.id}</td>
                  <td>{o.customer}</td>
                  <td>{o.product}</td>
                  <td>{o.qty}</td>
                  <td>
                    <span
                      className={`${styles.status} ${o.status === "Pending"
                        ? styles.pending
                        : o.status === "Completed"
                          ? styles.completed
                          : styles.ready
                        }`}
                    >
                      {o.status}
                    </span>
                  </td>
                  <td>
                    {o.status === "Pending" && (
                      <button
                        className={styles.smallBtn}
                        onClick={() => updateOrderStatus(o.id, "Ready to Pickup")}
                      >
                        Mark Ready
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {totalOrderPages > 1 && (
          <Pagination
            currentPage={currentOrderPage}
            totalPages={totalOrderPages}
            paginate={paginateOrders}
          />
        )}


      </section>
    </>
  );

  const renderProducts = () => (
    <section className={styles.products}>
      <div className={styles.productsHeader}>
        <h2>My Products</h2>
        <button
          className={styles.btn}
          onClick={() => {
            setEditingProduct(null);
            // setNewProduct({
            //   name: "",
            //   price: 0,
            //   stock: "In Stock",
            //   status: "Available",
            //   image: "🌱",
            //   description: "",
            //   category: "Vegetables",
            // });
            setShowAddProductModal(true);
          }}
        >
          Add New Product
        </button>
      </div>

      {currentProducts.length > 0 ? (
        <>
          <div className={styles.tableContainer}>
            <table className={styles.productsTable}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>SoldCount</th>
                  <th>Status</th>
                  <th>Weight</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentProducts.map((p) => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <img
                      src={p.imageUrl}
                      alt={p.name}
                      className={styles.productImg}
                    />                  <td>{p.name}</td>
                    <td>₹ {p.price.toFixed(2)}</td>
                    <td>{p.quantity}</td>
                    {/* <td>
                    <span className={styles.status}>{p.status}</span>
                  </td> */}
                    <td>{p.quantity}</td>

                    <td>

                      <span className={styles.status}>
                        {p.quantity <= 0
                          ? "Out of Stock"
                          : p.quantity < 7
                            ? "Low Stock"
                            : "Available"}
                      </span>
                    </td>
                    <td>{p.weight}</td>
                    <td className={styles.actions}>
                      <button
                        className={styles.icon}
                        onClick={() => handleViewProduct(p)}
                        title="View"
                      >
                        <Eye size={18} />
                      </button>
                      <button
                        className={styles.icon}
                        onClick={() => handleEditProduct(p)}
                        title="Edit"
                      >
                        ✏️
                      </button>
                      <button
                        className={styles.icon}
                        onClick={() => handleDeleteProduct(p)}
                        title="Delete"
                      >
                        🗑
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalProductPages > 1 && (
            <Pagination
              currentPage={currentProductPage}
              totalPages={totalProductPages}
              paginate={paginateProducts}
            />
          )}
        </>
      ) : (
        <div className={styles.noProducts}>
          <p>Products not found</p>
        </div>
      )}
    </section>
  );


  const renderOrders = () => (
    <section className={styles.products}>
      <div className={styles.productsHeader}>
        <h2>Recent Orders</h2>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.productsTable}>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Product</th>
              <th>Qty</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentOrders.map((o) => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{o.customer}</td>
                <td>{o.product}</td>
                <td>{o.qty}</td>
                <td>{o.date}</td>
                <td>
                  <span
                    className={`${styles.status} ${o.status === "Pending"
                      ? styles.pending
                      : o.status === "Completed"
                        ? styles.completed
                        : styles.ready
                      }`}
                  >
                    {o.status}
                  </span>
                </td>
                <td>
                  {o.status === "Pending" && (
                    <button
                      className={styles.smallBtn}
                      onClick={() => updateOrderStatus(o.id, "Ready to Pickup")}
                    >
                      Mark Ready
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {totalOrderPages > 1 && (
        <Pagination
          currentPage={currentOrderPage}
          totalPages={totalOrderPages}
          paginate={paginateOrders}
        />
      )}

    </section>
  );

  const renderDeliveries = () => (
    <section className={styles.products}>
      <div className={styles.productsHeader}>
        <h2>Delivery Status</h2>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.productsTable}>
          <thead>
            <tr>
              <th>Delivery ID</th>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Address</th>
              <th>Est. Delivery</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentDeliveries.map((d) => (
              <tr key={d.id}>
                <td>{d.id}</td>
                <td>{d.orderId}</td>
                <td>{d.customer}</td>
                <td>{d.address}</td>
                <td>{d.estimatedDelivery}</td>
                <td>
                  <span
                    className={`${styles.status} ${d.status === "Scheduled"
                      ? styles.pending
                      : d.status === "Delivered"
                        ? styles.completed
                        : styles.ready
                      }`}
                  >
                    {d.status}
                  </span>
                </td>
                <td>
                  {d.status !== "Delivered" && (
                    <button
                      className={styles.smallBtn}
                      onClick={() => updateDeliveryStatus(d.id, "Delivered")}
                    >
                      Mark Delivered
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>


      {totalDeliveryPages > 1 && (
        <Pagination
          currentPage={currentDeliveryPage}
          totalPages={totalDeliveryPages}
          paginate={paginateDeliveries}
        />
      )}
    </section>
  );

  const renderSettings = () => (
    <section className={styles.settings}>
      <h2>Account Settings</h2>
      <div className={styles.settingsCard}>
        <h3>Profile Information</h3>
        <p><strong>Name:</strong> {farmerProfile?.firstName} {farmerProfile?.lastName}</p>
        <p><strong>Email:</strong> {farmerProfile?.emailId}</p>
        <p><strong>Phone:</strong> {farmerProfile?.mobileNumber}</p>
        {/* <p><strong>Address:</strong> {farmerProfile.?address}</p> */}
        {/* <p><strong>Farm Name:</strong> {farmerProfile.farmName}</p>
        <p><strong>Member Since:</strong> {farmerProfile.joinDate}</p> */}

        <button
          className={styles.btn}
          style={{ marginTop: '15px' }}
          onClick={() => setShowProfileModal(true)}
        >
          Edit Profile
        </button>
      </div>
    </section>
  );
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, type, value, files } = e.target as HTMLInputElement;

    if (type === "file" && files && files[0])
    {
      setFarmerProfile(prev =>
        prev ? { ...prev, [name]: files[0] } : prev
      );
    } else
    {
      setFarmerProfile(prev =>
        prev ? { ...prev, [name]: value } : prev
      );
    }
  };

  const handleMenuClick = (menu: string) => {
    setActiveMenu(menu);
    setMobileOpen(false);
  };

  return (
    <div className={styles.dashboardContainer}>
      {/* Sidebar */}
      <div className={`${styles.sidebar} ${mobileOpen ? styles.open : ""}`}>
        <div className={styles.logo}>
          <img src={logo} alt="Farm2Home Logo" className={styles.logoImg} />
          <span>Farm2Home</span>
        </div>
        <nav>
          {["Dashboard", "My Products", "Orders", "Deliveries", "Settings"].map((item) => (
            <a
              key={item}
              href="#"
              className={activeMenu === item ? styles.active : ""}
              onClick={() => handleMenuClick(item)}
            >
              {item}
            </a>
          ))}
          <a href="#" onClick={logout}>Logout</a>
        </nav>
      </div>

      {/* Main Content */}
      <main className={styles.main}>
        {/* Header */}
        <header className={styles.header}>
          <button className={styles.menuBtn} onClick={() => setMobileOpen(!mobileOpen)}>
            ☰
          </button>
          <h1>{activeMenu}</h1>
          <div className={styles.profile} onClick={() => setShowProfileModal(true)}>
            <span className={styles.farmerName}>{farmerProfile?.firstName}'s</span>
            <div className={styles.profileCircle}>
              {farmerProfile?.firstName?.charAt(0) ?? "?"}
            </div>
          </div>
        </header>

        {/* Render content based on active menu with animation */}
        <div className={`${styles.content} ${animateContent ? styles.fadeIn : ''}`}>
          {activeMenu === "Dashboard" && renderDashboard()}
          {activeMenu === "My Products" && renderProducts()}
          {activeMenu === "Orders" && renderOrders()}
          {activeMenu === "Deliveries" && renderDeliveries()}
          {activeMenu === "Settings" && renderSettings()}
        </div>
        {showAddProductModal && (
          <div className={styles.modalOverlay}>
            <div className={styles.modal}>
              <h2>{editingProduct ? "Edit Product" : "Add New Product"}</h2>

              {/* Product Name */}
              <div className={styles.formGroup}>
                <label>Product Name</label>
                <input
                  type="text"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                />
                {errors.name && <p className={styles.error}>{errors.name}</p>}
              </div>

              <div className={styles.formGroup}>
                <label>Weight</label>
                <select
                  value={newProduct.weight}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, weight: e.target.value })
                  }
                >
                  <option value="" disabled>
                    Select weiht
                  </option>
                  <option value="0.5kg">0.5 kg</option>
                  <option value="1kg">1 kg</option>
                  <option value="2kg">2 kg</option>
                  <option value="5kg">5 kg</option>
                  <option value="10kg">10 kg</option>
                  <option value="250kg">250 kg</option>
                </select>
                {errors.weight && <p className={styles.error}>{errors.weight}</p>}
              </div>

              {/* Price */}
              <div className={styles.formGroup}>
                <label>Price (₹)</label>
                <input
                  type="text"
                  // min=""
                  // step="0.01"
                  value={newProduct.price}
                  // onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                  onChange={(e) =>
                    setNewProduct({
                      ...newProduct,
                      price: e.target.value ? Number(e.target.value) : 0,
                    })
                  }

                />
                {errors.price && <p className={styles.error}>{errors.price}</p>}
              </div>

              {/* Quantity */}
              <div className={styles.formGroup}>
                <label>Quantity</label>
                <input
                  type="text"
                  // min="1"
                  value={newProduct.quantity}
                  // onChange={(e) => setNewProduct({ ...newProduct, quantity: e.target.value })}
                  onChange={(e) =>
                    setNewProduct({
                      ...newProduct,
                      quantity: e.target.value ? Number(e.target.value) : 0,
                    })
                  }

                />
                {errors.quantity && <p className={styles.error}>{errors.quantity}</p>}
              </div>

              {/* Category */}
              <div className={styles.formGroup}>
                <label>Category</label>
                <select
                  value={newProduct.category}
                  onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                >
                  <option value="">-- Select Category --</option>
                  <option value="Vegetables">Vegetables</option>
                  <option value="Fruits">Fruits</option>
                  <option value="Leafy Greens">Leafy Greens</option>
                  <option value="Grains">Grains</option>
                  <option value="Milk">Dairy</option>
                </select>
                {errors.category && <p className={styles.error}>{errors.category}</p>}
              </div>

              {/* Image Upload */}
              <div className={styles.formGroup}>
                <label>Product Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, imageUrl: e.target.files?.[0] || null })
                  }
                />
                {errors.imageUrl && <p className={styles.error}>{errors.imageUrl}</p>}
              </div>

              {/* Description */}
              <div className={styles.formGroup}>
                <label>Description</label>
                <textarea
                  value={newProduct.description}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, description: e.target.value })
                  }
                />
                {errors.description && <p className={styles.error}>{errors.description}</p>}
              </div>


              <div className={styles.modalActions}>
                <button className={styles.btn} onClick={handleAddProduct} disabled={buttonLoading}>
                  {buttonLoading ? (
                    <CircularProgress size={22} sx={{ color: "white" }} />
                  ) : (
                    editingProduct ? "Update Product" : "Add Product"
                  )}
                </button>

                <button
                  className={styles.cancelBtn}
                  onClick={() => setShowAddProductModal(false)}
                  disabled={buttonLoading}
                >
                  Cancel
                </button>
              </div>

            </div>
          </div>
        )}
        {showUpdateProductModal && (
          <div className={styles.modalOverlay}>
            <div className={styles.modal}>
              <h2>{editingProduct ? "Edit Product" : "Add New Product"}</h2>

              {/* Product Name */}
              <div className={styles.formGroup}>
                <label>Product Name</label>
                <input
                  type="text"
                  value={updateProduct.name}
                  onChange={(e) =>
                    setUpdateProduct({ ...updateProduct, name: e.target.value })
                  }
                />
                {errors.name && <p className={styles.error}>{errors.name}</p>}
              </div>

              {/* Weight */}
              <div className={styles.formGroup}>
                <label>Weight</label>
                <select
                  value={updateProduct.weight}
                  onChange={(e) =>
                    setUpdateProduct({ ...updateProduct, weight: e.target.value })
                  }
                >
                  <option value="" disabled>Select weight</option>
                  <option value="0.5kg">0.5 kg</option>
                  <option value="1kg">1 kg</option>
                  <option value="2kg">2 kg</option>
                  <option value="5kg">5 kg</option>
                  <option value="10kg">10 kg</option>
                  <option value="250kg">250 kg</option>
                </select>
                {errors.weight && <p className={styles.error}>{errors.weight}</p>}
              </div>

              {/* Price */}
              <div className={styles.formGroup}>
                <label>Price (₹)</label>
                <input
                  type="number"
                  value={updateProduct.price}
                  onChange={(e) =>
                    setUpdateProduct({
                      ...updateProduct,
                      price: e.target.value ? Number(e.target.value) : 0,
                    })
                  }
                />
                {errors.price && <p className={styles.error}>{errors.price}</p>}
              </div>

              {/* Quantity */}
              <div className={styles.formGroup}>
                <label>Quantity</label>
                <input
                  type="number"
                  value={updateProduct.quantity}
                  onChange={(e) =>
                    setUpdateProduct({
                      ...updateProduct,
                      quantity: e.target.value ? Number(e.target.value) : 0,
                    })
                  }
                />
                {errors.quantity && <p className={styles.error}>{errors.quantity}</p>}
              </div>

              {/* Category */}
              <div className={styles.formGroup}>
                <label>Category</label>
                <select
                  value={updateProduct.category}
                  onChange={(e) =>
                    setUpdateProduct({ ...updateProduct, category: e.target.value })
                  }
                >
                  <option value="">-- Select Category --</option>
                  <option value="Vegetables">Vegetables</option>
                  <option value="Fruits">Fruits</option>
                  <option value="Leafy Greens">Leafy Greens</option>
                  <option value="Grains">Grains</option>
                  <option value="Dairy">Dairy</option>
                </select>
                {errors.category && <p className={styles.error}>{errors.category}</p>}
              </div>

              {/* Product Image */}
              <div className={styles.formGroup}>
                <label>Product Image</label>
                {updateProduct.imageUrl && typeof updateProduct.imageUrl === "string" && (
                  <div className={styles.preview}>
                    <img src={updateProduct.imageUrl} alt="Current product" width={120} />
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setUpdateProduct({
                      ...updateProduct,
                      imageUrl: e.target.files?.[0] || null,
                    })
                  }
                />
                {errors.imageUrl && <p className={styles.error}>{errors.imageUrl}</p>}
              </div>

              {/* Description */}
              <div className={styles.formGroup}>
                <label>Description</label>
                <textarea
                  value={updateProduct.description}
                  onChange={(e) =>
                    setUpdateProduct({ ...updateProduct, description: e.target.value })
                  }
                />
                {errors.description && <p className={styles.error}>{errors.description}</p>}
              </div>

              <div className={styles.modalActions}>
                <button className={styles.btn} onClick={handleUpdateProduct} disabled={buttonLoading}>
                  {buttonLoading ? (
                    <CircularProgress size={22} sx={{ color: "white" }} />
                  ) : (
                    editingProduct ? "Update Product" : "Add Product"
                  )}
                </button>

                <button
                  className={styles.cancelBtn}
                  onClick={() => setShowUpdateProductModal(false)}
                  disabled={buttonLoading}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {showDeleteConfirm && (
          <div className={styles.modalOverlay}>
            <div className={styles.modal}>
              <h3>Confirm Deletion</h3>
              <p>Are you sure you want to delete product <strong>{updateProduct.name}</strong>?</p>
              <p>This action cannot be undone.</p>

              <div className={styles.detailActions}>
                <button
                  className={styles.reject}
                  onClick={() => deleteProduct(updateProduct.id, farmerProfile?.id ?? 0)}
                >
                  {buttonLoading ? (
                    <CircularProgress size={22} sx={{ color: "white" }} />
                  ) : (
                    "Yes Delete"
                  )}
                </button>
                <button
                  className={styles.close}
                  onClick={() => setShowUpdateProductModal(false)}
                  disabled={buttonLoading}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
        {/* View Product Modal */}
        {viewingProduct && (
          <div className={styles.modalOverlay} onClick={closeViewModal}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
              <h2>Product Details</h2>
              <div className={styles.productView}>

                <div className={styles.productImageLarge}>
                  <img
                    src={viewingProduct.imageUrl}
                    alt={viewingProduct.name}
                    className={styles.productImg}
                  />
                </div>
                <h3>{viewingProduct.name}</h3>
                <p><strong>Price:</strong> ₹ {viewingProduct.price.toFixed(2)}</p>
                <p><strong>Stock:</strong> {viewingProduct.quantity}</p>
                <p><strong>SoldCount:</strong> {viewingProduct.soldCount}</p>
                <p><strong>Weight:</strong> {viewingProduct.weight}</p>
                <p><strong>Category:</strong> {viewingProduct.category}</p>
                <p><strong>Description:</strong> {viewingProduct.description}</p>
              </div>
              <div className={styles.modalActions}>
                <button
                  className={styles.cancelBtn}
                  onClick={closeViewModal}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
        {showProfileModal && farmerProfile && (
          <div className={styles.modalOverlay}>
            <div className={styles.modal}>
              <h2>Edit Profile</h2>
              <form onSubmit={handleProfileUpdate}>

                <div className={styles.formGroup}>
                  <label>First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={farmerProfile.firstName || ""}
                    readOnly  // ⬅️ Cannot edit
                    className={styles.readOnly}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={farmerProfile.lastName || ""}
                    readOnly  // ⬅️ Cannot edit
                    className={styles.readOnly}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Email</label>
                  <input
                    type="email"
                    name="emailId"
                    value={farmerProfile.emailId || ""}
                    readOnly  // ⬅️ Cannot edit
                    className={styles.readOnly}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Phone</label>
                  <input
                    type="tel"
                    name="mobileNumber"
                    value={farmerProfile.mobileNumber || ""}
                    onChange={handleChange}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Age</label>
                  <input
                    type="number"
                    name="age"
                    value={farmerProfile.age || ""}
                    onChange={handleChange}
                  />
                </div>

                {/* ✅ File Uploads with Previews */}
                <div className={styles.formGroup}>
                  <label>Patta/Chitta Document</label>
                  <input
                    type="file"
                    name="pattaOrChittaImageUrl"
                    accept="image/*"
                    onChange={handleChange}
                  />
                  {farmerProfile.pattaOrChittaImageUrl && typeof farmerProfile.pattaOrChittaImageUrl === "string" && (
                    <img
                      src={farmerProfile.pattaOrChittaImageUrl}
                      alt="Patta/Chitta"
                      className={styles.previewImg}
                    />
                  )}
                </div>

                <div className={styles.formGroup}>
                  <label>Address Proof</label>
                  <input
                    type="file"
                    name="addressProofImageUrl"
                    accept="image/*"
                    onChange={handleChange}
                  />
                  {farmerProfile.addressProofImageUrl && typeof farmerProfile.addressProofImageUrl === "string" && (
                    <img
                      src={farmerProfile.addressProofImageUrl}
                      alt="Address Proof"
                      className={styles.previewImg}
                    />
                  )}
                </div>

                <div className={styles.formGroup}>
                  <label>Geo Strom Farming Land</label>
                  <input
                    type="file"
                    name="geoStromFarmingLandImageUrl"
                    accept="image/*"
                    onChange={handleChange}
                  />
                  {farmerProfile.geoStromFarmingLandImageUrl && typeof farmerProfile.geoStromFarmingLandImageUrl === "string" && (
                    <img
                      src={farmerProfile.geoStromFarmingLandImageUrl}
                      alt="Geo Strom Land"
                      className={styles.previewImg}
                    />
                  )}
                </div>

                <div className={styles.modalActions}>
                  <button type="submit" className={styles.btn}>
                    Save Changes
                  </button>
                  <button
                    type="button"
                    className={styles.cancelBtn}
                    onClick={() => setShowProfileModal(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}


        {/* Profile Modal */}
        {/* {showProfileModal && (
          <div className={styles.modalOverlay}>
            <div className={styles.modal}>
              <h2>Edit Profile</h2>
              <form onSubmit={handleProfileUpdate}>
                <div className={styles.formGroup}>
                  <label>First Name</label>
                  <input
                    type="text"
                    value={farmerProfile?.firstName}
                    onChange={(e) => setFarmerProfile({ ...farmerProfile, firstName: e.target.value })}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Last Name</label>
                  <input
                    type="text"
                    value={farmerProfile.lastName}
                    onChange={(e) => setFarmerProfile({ ...farmerProfile, lastName: e.target.value })}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Email</label>
                  <input
                    type="email"
                    value={farmerProfile.email}
                    onChange={(e) => setFarmerProfile({ ...farmerProfile, email: e.target.value })}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Phone</label>
                  <input
                    type="tel"
                    value={farmerProfile.phone}
                    onChange={(e) => setFarmerProfile({ ...farmerProfile, phone: e.target.value })}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Address</label>
                  <textarea
                    value={farmerProfile.address}
                    onChange={(e) => setFarmerProfile({ ...farmerProfile, address: e.target.value })}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Farm Name</label>
                  <input
                    type="text"
                    value={farmerProfile.farmName}
                    onChange={(e) => setFarmerProfile({ ...farmerProfile, farmName: e.target.value })}
                  />
                </div>
                <div className={styles.modalActions}>
                  <button type="submit" className={styles.btn}>
                    Save Changes
                  </button>
                  <button
                    type="button"
                    className={styles.cancelBtn}
                    onClick={() => setShowProfileModal(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )} */}
      </main>
    </div>
  );
};

export default FarmerDashboard;