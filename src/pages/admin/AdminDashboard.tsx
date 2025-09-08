// AdminDashboard.tsx
import React, { useState, useEffect } from "react";
import styles from "../../styles/admin/AdminDashboard.module.css";
import logo from "../../assets/logo-removebg-preview.png";
import { useNavigate, Link } from "react-router-dom";
import CircularProgress from "@mui/material/CircularProgress";
import ApiEndpoints from "../../api/ApiEndpoints";
import { toast } from "react-toastify";
import { AdminApi } from "../../api/admin/adminApi";
import { storage } from "../../utils/storage";
import { LogOut } from "lucide-react";
import {
  HourglassEmpty,
  CheckCircle,
  Cancel,
  Person,
  TwoWheeler,
  Delete,
  Search,
  ExpandMore,
  ExpandLess,
  Visibility,
  Menu as MenuIcon,
  Dashboard as DashboardIcon
} from "@mui/icons-material";
import { AppConstants } from "../../constants/appConstants";

// Interface definitions
interface Farmer {
  id: number;
  name: string;
  email: string;
  mobile: string;
  type: string;
  age?: number;
  pattaOrChittaImageUrl?: string;
  addressProofImageUrl?: string;
  geoStromFarmingLandImageUrl?: string;
  reason: string;
  status: string;
  createdAt: string;
}

interface Customer {
  id: number;
  name: string;
  email: string;
  mobile: string;
  createdAt: string;
  orders: number;
}

interface DeliveryBoy {
  id: number;
  name: string;
  email: string;
  mobile: string;
  status: string;
  reason: string;
  createdAt: string;
}

// Create a union type for all data types
type DataItem = Farmer | Customer | DeliveryBoy;

const AdminDashboard: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Farmers state
  const [pendingFarmers, setPendingFarmers] = useState<Farmer[]>([]);
  const [approvedFarmers, setApprovedFarmers] = useState<Farmer[]>([]);
  const [rejectedFarmers, setRejectedFarmers] = useState<Farmer[]>([]);

  // Customers state
  const [customers, setCustomers] = useState<Customer[]>([]);

  // Delivery boys state
  const [pendingDeliveryBoys, setPendingDeliveryBoys] = useState<DeliveryBoy[]>([]);
  const [approvedDeliveryBoys, setApprovedDeliveryBoys] = useState<DeliveryBoy[]>([]);
  const [rejectedDeliveryBoys, setRejectedDeliveryBoys] = useState<DeliveryBoy[]>([]);

  // UI states
  const [selectedFarmer, setSelectedFarmer] = useState<Farmer | null>(null);
  const [selectedDeliveryBoy, setSelectedDeliveryBoy] = useState<DeliveryBoy | null>(null);
  const [selectedMenu, setSelectedMenu] = useState("Dashboard");
  const [selectedSubMenu, setSelectedSubMenu] = useState("Overview");
  const [loading, setLoading] = useState(false);
  const [reason, setReason] = useState("");
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;

  // Button loading
  const [approveLoading, setApproveLoading] = useState(false);
  const [rejectLoading, setRejectLoading] = useState(false);

  // Counts
  const [pendingFarmerCount, setPendingFarmerCount] = useState(0);
  const [approvedFarmerCount, setApprovedFarmerCount] = useState(0);
  const [rejectedFarmerCount, setRejectedFarmerCount] = useState(0);

  const [customerCount, setCustomerCount] = useState(0);

  const [pendingDeliveryBoyCount, setPendingDeliveryBoyCount] = useState(0);
  const [approvedDeliveryBoyCount, setApprovedDeliveryBoyCount] = useState(0);
  const [rejectedDeliveryBoyCount, setRejectedDeliveryBoyCount] = useState(0);
  const [storageToken, setStorageToken] = useState("");
  const navigate = useNavigate();

  // Menu expansion state
  const [expandedMenus, setExpandedMenus] = useState({
    dashboard: true,
    farmer: false,
    customer: false,
    deliveryBoy: false
  });
  // ---------- Fetch Farmers ----------
  const fetchFarmers = async (status: string) => {
    try
    {
      setLoading(true);
      const token = String(storage.getToken());
      setStorageToken(token);

      const response = await AdminApi.fetchPendingFarmerAccounts(
        ApiEndpoints.ADMIN_FETCH_PENDING_ACCOUNT_PROFILE,
        token,
        status
      );

      if (response?.data?.data)
      {
        const mappedFarmers: Farmer[] = response.data.data.map((f: any) => ({
          id: f.id,
          name: `${f.firstName} ${f.lastName}`,
          email: f.emailId,
          mobile: f.mobileNumber,
          type: f.farmerType,
          age: f.age,
          reason: f.reason,
          pattaOrChittaImageUrl: f.pattaOrChittaImageUrl,
          addressProofImageUrl: f.addressProofImageUrl,
          geoStromFarmingLandImageUrl: f.geoStromFarmingLandImageUrl,
          createdAt: f.createdAt,
          status: f.status,
        }));

        if (status === AppConstants.FARMER_PENDING_STATUS)
        {
          setPendingFarmers(mappedFarmers);
          setPendingFarmerCount(mappedFarmers.length);
        }
        if (status === AppConstants.FARMER_APPROVED_STATUS)
        {
          setApprovedFarmers(mappedFarmers);
          setApprovedFarmerCount(mappedFarmers.length);
        }
        if (status === AppConstants.FARMER_REJECTED_STATUS)
        {
          setRejectedFarmers(mappedFarmers);
          setRejectedFarmerCount(mappedFarmers.length);
        }
      }
    } catch (error: any)
    {
      setPendingFarmers([]);
      setApprovedFarmers([]);
      setRejectedFarmers([]);
      setRejectedFarmerCount(0);
      setApprovedFarmerCount(0);
      setPendingFarmerCount(0);
      // toast.error(error.message);
    } finally
    {
      setLoading(false);
    }
  };

  // Generate dummy data
  const generateDummyData = () => {
    // Farmers
    // const farmersPending: Farmer[] = [
    //   { id: 1, name: "John Doe", email: "john@example.com", mobile: "9876543210", type: "Organic", age: 35, reason: "", status: "Pending", createdAt: "2023-05-15" },
    //   { id: 2, name: "Jane Smith", email: "jane@example.com", mobile: "8765432109", type: "Traditional", age: 42, reason: "", status: "Pending", createdAt: "2023-05-18" },
    //   { id: 3, name: "Robert Brown", email: "robert@example.com", mobile: "7654321098", type: "Organic", age: 29, reason: "", status: "Pending", createdAt: "2023-05-20" }
    // ];

    // const farmersApproved: Farmer[] = [
    //   { id: 4, name: "Alice Johnson", email: "alice@example.com", mobile: "6543210987", type: "Traditional", age: 38, reason: "", status: "Approved", createdAt: "2023-04-10" },
    //   { id: 5, name: "Michael Williams", email: "michael@example.com", mobile: "5432109876", type: "Organic", age: 45, reason: "", status: "Approved", createdAt: "2023-04-15" }
    // ];

    // const farmersRejected: Farmer[] = [
    //   { id: 6, name: "Sarah Davis", email: "sarah@example.com", mobile: "4321098765", type: "Traditional", age: 31, reason: "Invalid documents", status: "Rejected", createdAt: "2023-05-10" },
    //   { id: 7, name: "David Wilson", email: "david@example.com", mobile: "3210987654", type: "Organic", age: 27, reason: "Address mismatch", status: "Rejected", createdAt: "2023-05-22" }
    // ];

    // Customers
    const customersData: Customer[] = [
      { id: 1, name: "Customer One", email: "customer1@example.com", mobile: "1111111111", createdAt: "2023-03-15", orders: 12 },
      { id: 2, name: "Customer Two", email: "customer2@example.com", mobile: "2222222222", createdAt: "2023-04-10", orders: 8 },
      { id: 3, name: "Customer Three", email: "customer3@example.com", mobile: "3333333333", createdAt: "2023-05-05", orders: 15 },
      { id: 4, name: "Customer Four", email: "customer4@example.com", mobile: "4444444444", createdAt: "2023-05-18", orders: 6 }
    ];

    // Delivery Boys
    const deliveryBoysPending: DeliveryBoy[] = [
      { id: 1, name: "Delivery Boy One", email: "db1@example.com", mobile: "5555555555", status: "Pending", reason: "", createdAt: "2023-05-17" },
      { id: 2, name: "Delivery Boy Two", email: "db2@example.com", mobile: "6666666666", status: "Pending", reason: "", createdAt: "2023-05-19" }
    ];

    const deliveryBoysApproved: DeliveryBoy[] = [
      { id: 3, name: "Delivery Boy Three", email: "db3@example.com", mobile: "7777777777", status: "Approved", reason: "", createdAt: "2023-04-12" },
      { id: 4, name: "Delivery Boy Four", email: "db4@example.com", mobile: "8888888888", status: "Approved", reason: "", createdAt: "2023-04-20" }
    ];

    const deliveryBoysRejected: DeliveryBoy[] = [
      { id: 5, name: "Delivery Boy Five", email: "db5@example.com", mobile: "9999999999", status: "Rejected", reason: "Invalid license", createdAt: "2023-05-12" }
    ];

    // Set states with dummy data
    // setPendingFarmers(farmersPending);
    // setApprovedFarmers(farmersApproved);
    // setRejectedFarmers(farmersRejected);

    setCustomers(customersData);

    setPendingDeliveryBoys(deliveryBoysPending);
    setApprovedDeliveryBoys(deliveryBoysApproved);
    setRejectedDeliveryBoys(deliveryBoysRejected);

    // Set counts
    // setPendingFarmerCount(farmersPending.length);
    // setApprovedFarmerCount(farmersApproved.length);
    // setRejectedFarmerCount(farmersRejected.length);

    setCustomerCount(customersData.length);

    setPendingDeliveryBoyCount(deliveryBoysPending.length);
    setApprovedDeliveryBoyCount(deliveryBoysApproved.length);
    setRejectedDeliveryBoyCount(deliveryBoysRejected.length);

    setLoading(false);
  };
  const checkExpiration = () => {
    const expiredTime = Number(storage.getExpiredTime()); // seconds
    const role = storage.getRole();
    const now = Date.now(); // ms
    if (role !== null && role !== undefined)
    {
      if (role === AppConstants.FARMER)
      {
        if (now > expiredTime * 1000)
        {
          navigate(AppConstants.FARMER_LOGIN_ENDPOINT);
        } else
        {
          navigate(AppConstants.FARMER_DASHBOARD_ENDPOINT);
        }
      } else if (role === AppConstants.ADMIN)
      {
        if (now > expiredTime * 1000)
        {
          navigate(AppConstants.ADMIN_LOGIN_ENDPOINT);
        } else
        {
          fetchFarmers(AppConstants.FARMER_PENDING_STATUS);
          fetchFarmers(AppConstants.FARMER_APPROVED_STATUS);
          fetchFarmers(AppConstants.FARMER_REJECTED_STATUS);
          navigate(AppConstants.ADMIN_DASHBOARD_ENDPOINT);
        }
      } else if (role === AppConstants.CUSTOMER){
         if (now < expiredTime * 1000){
         navigate(AppConstants.CUSTOMER_DASHBOARD_ENDPOINT);
         }else{
         navigate(AppConstants.CUSTOMER_LOGIN_ENDPOINT);
       }

      }
    } else
    {
      console.log("role " + role)
      storage.clearAll()
      navigate(AppConstants.LANDING);
    }
  };

  useEffect(() => {
    setLoading(true);
    // Simulate API call with timeout
    // setTimeout(() => {
    checkExpiration();
    generateDummyData();
    // }, 1000);
  }, []);

  // Toggle menu expansion
  const toggleMenu = (menu: string) => {
    setExpandedMenus(prev => ({
      ...prev,
      [menu]: !prev[menu as keyof typeof expandedMenus]
    }));
  };

  // Delete a particular farmer
  // const deleteFarmer = async (id: number) => {
  //   try {
  //     // In a real app, you would call an API here
  //     if (selectedMenu === "Farmer" && selectedSubMenu === "Pending") {
  //       setPendingFarmers(prev => prev.filter(farmer => farmer.id !== id));
  //       setPendingFarmerCount(prev => prev - 1);
  //     } else if (selectedMenu === "Farmer" && selectedSubMenu === "Approved") {
  //       setApprovedFarmers(prev => prev.filter(farmer => farmer.id !== id));
  //       setApprovedFarmerCount(prev => prev - 1);
  //     } else if (selectedMenu === "Farmer" && selectedSubMenu === "Rejected") {
  //       setRejectedFarmers(prev => prev.filter(farmer => farmer.id !== id));
  //       setRejectedFarmerCount(prev => prev - 1);
  //     }
  //     toast.success("Farmer deleted successfully!");
  //   } catch (error: any) {
  //     toast.error(error.message || "Failed to delete farmer");
  //   }
  // };
  const [farmerToDelete, setFarmerToDelete] = useState<Farmer | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Update the deleteFarmer function
  const deleteFarmer = async (id: number, farmerName: string) => {
    try
    {
      // Close the confirmation dialog
      setShowDeleteConfirm(false);
      setFarmerToDelete(null);

      await AdminApi.deleteFarmerAccounts(ApiEndpoints.ADMIN_DELETE_FARMER_ACCOUNT_PROFILE, storageToken, id);
      setSelectedFarmer(null);
      fetchFarmers(AppConstants.FARMER_PENDING_STATUS);
      fetchFarmers(AppConstants.FARMER_APPROVED_STATUS);
      fetchFarmers(AppConstants.FARMER_REJECTED_STATUS);

      toast.success(`Farmer ${farmerName} deleted successfully!`);
    } catch (error: any)
    {
      toast.error(error.message || "Failed to delete farmer");
    }
  };

  // Add a function to handle the delete confirmation
  const confirmDelete = (farmer: Farmer) => {
    setFarmerToDelete(farmer);
    setShowDeleteConfirm(true);
  };

  // Add a function to cancel deletion
  const cancelDelete = () => {
    setShowDeleteConfirm(false);
    setFarmerToDelete(null);
  };

  // Delete all rejected farmers from the last week
  const deleteAllRejectedFarmers = async () => {
    try
    {
      // In a real app, you would call an API here
      setRejectedFarmers([]);
      setRejectedFarmerCount(0);
      toast.success("All rejected farmers from the last week deleted successfully!");
    } catch (error: any)
    {
      toast.error(error.message || "Failed to delete rejected farmers");
    }
  };

  // Delete a customer
  const deleteCustomer = async (id: number) => {
    try
    {
      // In a real app, you would call an API here
      setCustomers(prev => prev.filter(customer => customer.id !== id));
      setCustomerCount(prev => prev - 1);
      toast.success("Customer deleted successfully!");
    } catch (error: any)
    {
      toast.error(error.message || "Failed to delete customer");
    }
  };

  // Delete a delivery boy
  const deleteDeliveryBoy = async (id: number) => {
    try
    {
      // In a real app, you would call an API here
      if (selectedMenu === "Delivery Boy" && selectedSubMenu === "Pending")
      {
        setPendingDeliveryBoys(prev => prev.filter(db => db.id !== id));
        setPendingDeliveryBoyCount(prev => prev - 1);
      } else if (selectedMenu === "Delivery Boy" && selectedSubMenu === "Approved")
      {
        setApprovedDeliveryBoys(prev => prev.filter(db => db.id !== id));
        setApprovedDeliveryBoyCount(prev => prev - 1);
      } else if (selectedMenu === "Delivery Boy" && selectedSubMenu === "Rejected")
      {
        setRejectedDeliveryBoys(prev => prev.filter(db => db.id !== id));
        setRejectedDeliveryBoyCount(prev => prev - 1);
      }
      toast.success("Delivery boy deleted successfully!");
    } catch (error: any)
    {
      toast.error(error.message || "Failed to delete delivery boy");
    }
  };

  // Delete all rejected delivery boys from the last week
  const deleteAllRejectedDeliveryBoys = async () => {
    try
    {
      // In a real app, you would call an API here
      setRejectedDeliveryBoys([]);
      setRejectedDeliveryBoyCount(0);
      toast.success("All rejected delivery boys from the last week deleted successfully!");
    } catch (error: any)
    {
      toast.error(error.message || "Failed to delete rejected delivery boys");
    }
  };

  // Approve farmer/delivery boy
  const handleApprove = async (id: number, type: string) => {
    if (!selectedFarmer) return;
    if (!reason.trim())
    {
      toast.error("Please select a reason for rejection.");
      return;
    }
    setApproveLoading(true);
    try
    {
      if (type === 'farmer' && selectedFarmer)
      {
        await AdminApi.updateFarmerStatus(ApiEndpoints.CHANGE_FARMER_STATUS, id, AppConstants.FARMER_APPROVED_STATUS, reason,
          storageToken
        );
        toast.success(`Farmer ${selectedFarmer.name} approved!`);
        setSelectedFarmer(null);
        fetchFarmers(AppConstants.FARMER_PENDING_STATUS);
        fetchFarmers(AppConstants.FARMER_APPROVED_STATUS);
        fetchFarmers(AppConstants.FARMER_REJECTED_STATUS);
        // Move from pending to approved
        // const farmerToApprove = pendingFarmers.find(f => f.id === id);
        // if (farmerToApprove) {
        //   setApprovedFarmers(prev => [...prev, {...farmerToApprove, status: "Approved"}]);
        //   setPendingFarmers(prev => prev.filter(f => f.id !== id));
        //   setApprovedFarmerCount(prev => prev + 1);
        //   setPendingFarmerCount(prev => prev - 1);
        // }
      } else if (type === 'deliveryBoy' && selectedDeliveryBoy)
      {
        // Move from pending to approved
        const deliveryBoyToApprove = pendingDeliveryBoys.find(db => db.id === id);
        if (deliveryBoyToApprove)
        {
          setApprovedDeliveryBoys(prev => [...prev, { ...deliveryBoyToApprove, status: "Approved" }]);
          setPendingDeliveryBoys(prev => prev.filter(db => db.id !== id));
          setApprovedDeliveryBoyCount(prev => prev + 1);
          setPendingDeliveryBoyCount(prev => prev - 1);
        }
        toast.success("Delivery boy approved!");
      }
      setSelectedFarmer(null);
      setSelectedDeliveryBoy(null);
    } catch (error: any)
    {
      toast.error(error.message || "Approve failed");
    } finally
    {
      setApproveLoading(false);
    }
  };

  // Reject farmer/delivery boy
  const handleReject = async (id: number, type: 'farmer' | 'deliveryBoy') => {
    if (!reason.trim())
    {
      toast.error("Please select a reason for rejection.");
      return;
    }
    setRejectLoading(true);
    try
    {
      if (type === 'farmer' && selectedFarmer)
      {
        // Move from pending to rejected
        const farmerToReject = pendingFarmers.find(f => f.id === id);
        if (farmerToReject)
        {
          setRejectedFarmers(prev => [...prev, { ...farmerToReject, status: "Rejected", reason }]);
          setPendingFarmers(prev => prev.filter(f => f.id !== id));
          setRejectedFarmerCount(prev => prev + 1);
          setPendingFarmerCount(prev => prev - 1);
        }
        toast.success("Farmer rejected!");
      } else if (type === 'deliveryBoy' && selectedDeliveryBoy)
      {
        // Move from pending to rejected
        const deliveryBoyToReject = pendingDeliveryBoys.find(db => db.id === id);
        if (deliveryBoyToReject)
        {
          setRejectedDeliveryBoys(prev => [...prev, { ...deliveryBoyToReject, status: "Rejected", reason }]);
          setPendingDeliveryBoys(prev => prev.filter(db => db.id !== id));
          setRejectedDeliveryBoyCount(prev => prev + 1);
          setPendingDeliveryBoyCount(prev => prev - 1);
        }
        toast.success("Delivery boy rejected!");
      }
      setSelectedFarmer(null);
      setSelectedDeliveryBoy(null);
      setReason("");
    } catch (error: any)
    {
      toast.error(error.message || "Reject failed");
    } finally
    {
      setRejectLoading(false);
    }
  };

  // Get data based on selected menu
  const getData = (): DataItem[] => {
    if (selectedMenu === "Farmer")
    {
      if (selectedSubMenu === "Pending") return pendingFarmers;
      if (selectedSubMenu === "Approved") return approvedFarmers;
      if (selectedSubMenu === "Rejected") return rejectedFarmers;
    }

    if (selectedMenu === "Customer")
    {
      return customers;
    }

    if (selectedMenu === "Delivery Boy")
    {
      if (selectedSubMenu === "Pending") return pendingDeliveryBoys;
      if (selectedSubMenu === "Approved") return approvedDeliveryBoys;
      if (selectedSubMenu === "Rejected") return rejectedDeliveryBoys;
    }

    return [];
  };

  const data = getData();

  // Filter data based on search query
  const filteredData = data.filter((item: DataItem) =>
    item.name.includes(searchQuery.toLowerCase()) ||
    item.email.includes(searchQuery.toLowerCase()) ||
    item.mobile.includes(searchQuery)
  );

  // Pagination
  const indexOfLast = currentPage * rowsPerPage;
  const indexOfFirst = indexOfLast - rowsPerPage;
  const currentRows = filteredData.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredData.length / rowsPerPage) || 1;

  // Type guard functions
  const isFarmer = (item: DataItem): item is Farmer => {
    return (item as Farmer).type !== undefined;
  };

  const isDeliveryBoy = (item: DataItem): item is DeliveryBoy => {
    return (item as DeliveryBoy).status !== undefined && (item as Farmer).type === undefined;
  };

  const isCustomer = (item: DataItem): item is Customer => {
    return (item as Customer).orders !== undefined;
  };

  // ESC close zoom
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomedImage(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);
const handleLogout = () => {
  storage.clearAll();           // clear role / token
  navigate(AppConstants.LANDING);        // or window.location.href = "/login"
};

  return (
    <div className={styles.dashboardContainer}>
      {/* Sidebar */}
      <aside className={`${styles.sidebar} ${mobileOpen ? styles.open : ""}`}>
        <div className={styles.logoWrapper}>
          <Link to="/">
            <img src={logo} alt="Logo" className={styles.loginLogoImage} />
          </Link>
        </div>
        <nav>
          {/* Dashboard Menu */}
          <div className={styles.menuCategory}>
            <div
              className={`${styles.menuHeader} ${selectedMenu === "Dashboard" ? styles.activeMenu : ""}`}
              onClick={() => {
                setSelectedMenu("Dashboard");
                setSelectedSubMenu("Overview");
              }}
            >
              <DashboardIcon className={styles.menuIcon} />
              <span>Dashboard</span>
            </div>
          </div>

          {/* Farmer Menu */}
          <div className={styles.menuCategory}>
            <div
              className={styles.menuHeader}
              onClick={() => toggleMenu('farmer')}
            >
              <Person className={styles.menuIcon} />
              <span>Farmer</span>
              {expandedMenus.farmer ? <ExpandLess /> : <ExpandMore />}
            </div>
            {expandedMenus.farmer && (
              <div className={styles.subMenu}>
                {["Pending", "Approved", "Rejected"].map((subMenu) => (
                  <a
                    key={subMenu}
                    href="#"
                    className={selectedMenu === "Farmer" && selectedSubMenu === subMenu ? styles.active : ""}
                    onClick={(e) => {
                      e.preventDefault();
                      setSelectedMenu("Farmer");
                      setSelectedSubMenu(subMenu);
                      setCurrentPage(1);
                      setSearchQuery("");
                    }}
                  >
                    {subMenu}
                  </a>
                ))}
              </div>
            )}
            
          </div>

          {/* Customer Menu */}
          <div className={styles.menuCategory}>
            <div
              className={styles.menuHeader}
              onClick={() => toggleMenu('customer')}
            >
              <Person className={styles.menuIcon} />
              <span>Customer</span>
              {expandedMenus.customer ? <ExpandLess /> : <ExpandMore />}
            </div>
            {expandedMenus.customer && (
              <div className={styles.subMenu}>
                <a
                  href="#"
                  className={selectedMenu === "Customer" ? styles.active : ""}
                  onClick={(e) => {
                    e.preventDefault();
                    setSelectedMenu("Customer");
                    setSelectedSubMenu("List");
                    setCurrentPage(1);
                    setSearchQuery("");
                  }}
                >
                  List
                </a>
              </div>
            )}
          </div>

          {/* Delivery Boy Menu */}
          <div className={styles.menuCategory}>
            <div
              className={styles.menuHeader}
              onClick={() => toggleMenu('deliveryBoy')}
            >
              <TwoWheeler className={styles.menuIcon} />
              <span>Delivery Boy</span>
              {expandedMenus.deliveryBoy ? <ExpandLess /> : <ExpandMore />}
            </div>
            {expandedMenus.deliveryBoy && (
              <div className={styles.subMenu}>
                {["Pending", "Approved", "Rejected"].map((subMenu) => (
                  <a
                    key={subMenu}
                    href="#"
                    className={selectedMenu === "Delivery Boy" && selectedSubMenu === subMenu ? styles.active : ""}
                    onClick={(e) => {
                      e.preventDefault();
                      setSelectedMenu("Delivery Boy");
                      setSelectedSubMenu(subMenu);
                      setCurrentPage(1);
                      setSearchQuery("");
                    }}
                  >
                    {subMenu}
                  </a>
                ))}
              </div>
            )}
          </div>
          <div className={styles.menuHeader} onClick={handleLogout}>
         <LogOut className={styles.menuIcon} />
  <span>Logout</span>
  </div>
        </nav>
      </aside>

      {/* Main */}
      <main className={styles.main}>
        <header className={styles.header}>
          <button className={styles.menuBtn} onClick={() => setMobileOpen(!mobileOpen)}>
            <MenuIcon />
          </button>
          <h1 className={styles.pageTitle}>{selectedMenu} - {selectedSubMenu}</h1>
          <div className={styles.profile}>
            <div className={styles.avatarCircle}>A</div>
            <span className={styles.adminName}>Admin</span>
          </div>
        </header>

        {/* Dashboard Cards - Only shown when Dashboard is selected */}
        {selectedMenu === "Dashboard" && (
          <div className={styles.dashboardCards}>
            {/* Farmers Overview */}
            <div className={styles.cardSection}>
              <h2 className={styles.cardSectionTitle}>
                <Person className={styles.sectionIcon} />
                Farmers Overview
              </h2>
              <div className={styles.cardRow}>
                <div className={`${styles.statCard} ${styles.pending}`}>
                  <div className={styles.cardIcon}>
                    <HourglassEmpty fontSize="large" />
                  </div>
                  <div className={styles.statValue}>{pendingFarmerCount}</div>
                  <div className={styles.statLabel}>Pending Farmers</div>
                </div>
                <div className={`${styles.statCard} ${styles.approved}`}>
                  <div className={styles.cardIcon}>
                    <CheckCircle fontSize="large" />
                  </div>
                  <div className={styles.statValue}>{approvedFarmerCount}</div>
                  <div className={styles.statLabel}>Approved Farmers</div>
                </div>
                <div className={`${styles.statCard} ${styles.rejected}`}>
                  <div className={styles.cardIcon}>
                    <Cancel fontSize="large" />
                  </div>
                  <div className={styles.statValue}>{rejectedFarmerCount}</div>
                  <div className={styles.statLabel}>Rejected Farmers</div>
                </div>
              </div>
            </div>

            {/* Delivery Boys Overview */}
            <div className={styles.cardSection}>
              <h2 className={styles.cardSectionTitle}>
                <TwoWheeler className={styles.sectionIcon} />
                Delivery Boys Overview
              </h2>
              <div className={styles.cardRow}>
                <div className={`${styles.statCard} ${styles.pending}`}>
                  <div className={styles.cardIcon}>
                    <HourglassEmpty fontSize="large" />
                  </div>
                  <div className={styles.statValue}>{pendingDeliveryBoyCount}</div>
                  <div className={styles.statLabel}>Pending Delivery Boys</div>
                </div>
                <div className={`${styles.statCard} ${styles.approved}`}>
                  <div className={styles.cardIcon}>
                    <CheckCircle fontSize="large" />
                  </div>
                  <div className={styles.statValue}>{approvedDeliveryBoyCount}</div>
                  <div className={styles.statLabel}>Approved Delivery Boys</div>
                </div>
                <div className={`${styles.statCard} ${styles.rejected}`}>
                  <div className={styles.cardIcon}>
                    <Cancel fontSize="large" />
                  </div>
                  <div className={styles.statValue}>{rejectedDeliveryBoyCount}</div>
                  <div className={styles.statLabel}>Rejected Delivery Boys</div>
                </div>
              </div>
            </div>

            {/* Customers */}
            <div className={styles.cardSection}>
              <h2 className={styles.cardSectionTitle}>
                <Person className={styles.sectionIcon} />
                Customers
              </h2>
              <div className={styles.cardRow}>
                <div className={`${styles.statCard} ${styles.customers}`}>
                  <div className={styles.cardIcon}>
                    <Person fontSize="large" />
                  </div>
                  <div className={styles.statValue}>{customerCount}</div>
                  <div className={styles.statLabel}>Total Customers</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Data Table - Only shown when not on Dashboard */}
        {selectedMenu !== "Dashboard" && (
          <>
            {/* Search and Actions */}
            <div className={styles.actionsContainer}>
              <div className={styles.searchContainer}>
                <Search className={styles.searchIcon} />
                <input
                  type="text"
                  placeholder={`Search ${selectedMenu.toLowerCase()} by name, email or mobile...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={styles.searchInput}
                />
              </div>

              {/* Bulk actions for rejected items */}
              {/* {(selectedMenu === "Farmer" && selectedSubMenu === "Rejected") && (
                <button 
                  className={styles.bulkDeleteBtn}
                  onClick={deleteAllRejectedFarmers}
                >
                  <Delete /> Delete All Rejected (Last Week)
                </button>
              )} */}

              {(selectedMenu === "Delivery Boy" && selectedSubMenu === "Rejected") && (
                <button
                  className={styles.bulkDeleteBtn}
                  onClick={deleteAllRejectedDeliveryBoys}
                >
                  <Delete /> Delete All Rejected (Last Week)
                </button>
              )}
            </div>

            {/* Data Table */}
            <section className={styles.dataSection}>
              {loading ? (
                <div className={styles.loadingContainer}>
                  <CircularProgress sx={{ color: "blue" }} />
                  <p>Loading data...</p>
                </div>
              ) : filteredData.length === 0 ? (
                <div className={styles.noDataWrapper}>
                  <p className={styles.noDataText}>No {selectedMenu} {selectedSubMenu} Found</p>
                </div>
              ) : (
                <>
                  <div className={styles.tableContainer}>
                    <table className={styles.dataTable}>
                      <thead>
                        <tr>
                          <th>ID</th>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Mobile</th>
                          {selectedMenu === "Customer" && <th>Orders</th>}
                          {selectedMenu !== "Customer" && <th>Status</th>}
                          {selectedMenu !== "Customer" && selectedSubMenu === "Rejected" && <th>Reason</th>}
                          {(selectedMenu === "Farmer" && selectedSubMenu === "Pending") && <th>Action</th>}
                          {(selectedMenu === "Delivery Boy" && selectedSubMenu === "Pending") && <th>Action</th>}
                          {(selectedMenu === "Farmer" && selectedSubMenu !== "Pending" && selectedSubMenu !== "Approved") && <th>Action</th>}
                          {/* {(selectedMenu === "Farmer" && selectedSubMenu !== "Approved") && <th>Action</th>} */}
                          {(selectedMenu === "Customer") && <th>Action</th>}
                          {(selectedMenu === "Delivery Boy" && selectedSubMenu !== "Pending") && <th>Action</th>}
                        </tr>
                      </thead>
                      <tbody>
                        {currentRows.map((item: DataItem) => (
                          <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.name}</td>
                            <td>{item.email}</td>
                            <td>{item.mobile}</td>

                            {selectedMenu === "Customer" && isCustomer(item) && (
                              <td>{item.orders}</td>
                            )}

                            {selectedMenu !== "Customer" && (isFarmer(item) || isDeliveryBoy(item)) && (
                              <td>
                                <span className={`${styles.statusBadge} ${styles[item.status.toLowerCase()]}`}>
                                  {item.status}
                                </span>
                              </td>
                            )}

                            {selectedMenu !== "Customer" && selectedSubMenu === "Rejected" && (isFarmer(item) || isDeliveryBoy(item)) && (
                              <td>{item.reason}</td>
                            )}

                            {/* View button for pending farmers/delivery boys */}
                            {(selectedMenu === "Farmer" && selectedSubMenu === "Pending" && isFarmer(item)) && (
                              <td>
                                <button
                                  className={styles.viewBtn}
                                  onClick={() => setSelectedFarmer(item)}
                                >
                                  <Visibility /> View
                                </button>
                              </td>
                            )}

                            {(selectedMenu === "Delivery Boy" && selectedSubMenu === "Pending" && isDeliveryBoy(item)) && (
                              <td>
                                <button
                                  className={styles.viewBtn}
                                  onClick={() => setSelectedDeliveryBoy(item)}
                                >
                                  <Visibility /> View
                                </button>
                              </td>
                            )}

                            {/* Delete button for non-pending items */}

                            {(selectedMenu === "Farmer" && selectedSubMenu !== "Approved" && selectedSubMenu !== "Pending" && isFarmer(item)) && (
                              <td>
                                <button
                                  className={styles.deleteBtn}
                                  onClick={() => confirmDelete(item)}
                                >
                                  <Delete /> Delete
                                </button>
                              </td>
                            )}

                            {(selectedMenu === "Customer" && isCustomer(item)) && (
                              <td>
                                <button
                                  className={styles.deleteBtn}
                                  onClick={() => deleteCustomer(item.id)}
                                >
                                  <Delete /> Delete
                                </button>
                              </td>
                            )}

                            {(selectedMenu === "Delivery Boy" && selectedSubMenu !== "Pending" && isDeliveryBoy(item)) && (
                              <td>
                                <button
                                  className={styles.deleteBtn}
                                  onClick={() => deleteDeliveryBoy(item.id)}
                                >
                                  <Delete /> Delete
                                </button>
                              </td>
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Pagination */}
                  <div className={styles.pagination}>
                    <button onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))} disabled={currentPage === 1}>
                      Prev
                    </button>
                    <span>
                      Page {currentPage} of {totalPages}
                    </span>
                    <button
                      onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                      disabled={currentPage === totalPages}
                    >
                      Next
                    </button>
                  </div>
                </>
              )}
            </section>
          </>
        )}

        {/* Modal for Pending Farmers */}
        {(selectedMenu === "Farmer" && selectedSubMenu === "Pending") && selectedFarmer && (
          <div className={styles.modalOverlay}>
            <div className={styles.modal}>
              <h3>Farmer Verification</h3>
              <table className={styles.detailTable}>
                <tbody>
                  <tr><th>Name</th><td>{selectedFarmer.name}</td></tr>
                  <tr><th>Email</th><td>{selectedFarmer.email}</td></tr>
                  <tr><th>Mobile</th><td>{selectedFarmer.mobile}</td></tr>
                  <tr><th>Age</th><td>{selectedFarmer.age}</td></tr>
                  <tr><th>Type</th><td>{selectedFarmer.type}</td></tr>
                </tbody>
              </table>

              <div className={styles.detailImages}>
                {selectedFarmer.addressProofImageUrl && (
                  <img src={selectedFarmer.addressProofImageUrl} alt="Address Proof"
                    className={styles.imageBox} onClick={() => setZoomedImage(selectedFarmer.addressProofImageUrl!)} />
                )}
                {selectedFarmer.pattaOrChittaImageUrl && (
                  <img src={selectedFarmer.pattaOrChittaImageUrl} alt="Patta / Chitta"
                    className={styles.imageBox} onClick={() => setZoomedImage(selectedFarmer.pattaOrChittaImageUrl!)} />
                )}
                {selectedFarmer.geoStromFarmingLandImageUrl && (
                  <img src={selectedFarmer.geoStromFarmingLandImageUrl} alt="Farming Land"
                    className={styles.imageBox} onClick={() => setZoomedImage(selectedFarmer.geoStromFarmingLandImageUrl!)} />
                )}
              </div>

              {/* Reason */}
              <div className={styles.reasonWrapper}>
                <label htmlFor="reason">Select Reason:</label>
                <select
                  id="reason"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className={styles.reasonSelect}
                >
                  <option value="" disabled>-- Choose Reason --</option>
                  <option value="Bad Address Match">Bad Address Match</option>
                  <option value="Bad Request">Bad Request</option>
                  <option value="Invalid Documents">Invalid Documents</option>
                  <option value="Other">Other</option>
                  <option value="Good">Good</option>
                </select>
              </div>

              <div className={styles.detailActions}>
                <button
                  className={styles.reject}
                  onClick={() => handleReject(selectedFarmer.id, 'farmer')}
                  disabled={rejectLoading || approveLoading}
                >
                  {rejectLoading ? <CircularProgress size={20} sx={{ color: "white" }} /> : "Reject"}
                </button>
                <button
                  className={styles.approve}
                  onClick={() => handleApprove(selectedFarmer.id, 'farmer')}
                  disabled={approveLoading || rejectLoading}
                >
                  {approveLoading ? <CircularProgress size={20} sx={{ color: "white" }} /> : "Approve"}
                </button>
                <button
                  className={styles.close}
                  onClick={() => setSelectedFarmer(null)}
                  disabled={approveLoading || rejectLoading}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal for Pending Delivery Boys */}
        {(selectedMenu === "Delivery Boy" && selectedSubMenu === "Pending") && selectedDeliveryBoy && (
          <div className={styles.modalOverlay}>
            <div className={styles.modal}>
              <h3>Delivery Boy Verification</h3>
              <table className={styles.detailTable}>
                <tbody>
                  <tr><th>Name</th><td>{selectedDeliveryBoy.name}</td></tr>
                  <tr><th>Email</th><td>{selectedDeliveryBoy.email}</td></tr>
                  <tr><th>Mobile</th><td>{selectedDeliveryBoy.mobile}</td></tr>
                </tbody>
              </table>

              <div className={styles.detailImages}>
                <div className={styles.imagePlaceholder}>ID Proof</div>
                <div className={styles.imagePlaceholder}>License Document</div>
                <div className={styles.imagePlaceholder}>Vehicle Proof</div>
              </div>

              {/* Reason */}
              <div className={styles.reasonWrapper}>
                <label htmlFor="reason">Select Reason:</label>
                <select
                  id="reason"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className={styles.reasonSelect}
                >
                  <option value="" disabled>-- Choose Reason --</option>
                  <option value="Invalid License">Invalid License</option>
                  <option value="Address Mismatch">Address Mismatch</option>
                  <option value="Invalid Documents">Invalid Documents</option>
                  <option value="Good">Other</option>
                </select>
              </div>

              <div className={styles.detailActions}>
                <button
                  className={styles.reject}
                  onClick={() => handleReject(selectedDeliveryBoy.id, 'deliveryBoy')}
                  disabled={rejectLoading || approveLoading}
                >
                  {rejectLoading ? <CircularProgress size={20} sx={{ color: "white" }} /> : "Reject"}
                </button>
                <button
                  className={styles.approve}
                  onClick={() => handleApprove(selectedDeliveryBoy.id, 'deliveryBoy')}
                  disabled={approveLoading || rejectLoading}
                >
                  {approveLoading ? <CircularProgress size={20} sx={{ color: "white" }} /> : "Approve"}
                </button>
                <button
                  className={styles.close}
                  onClick={() => setSelectedDeliveryBoy(null)}
                  disabled={approveLoading || rejectLoading}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {showDeleteConfirm && farmerToDelete && (
          <div className={styles.modalOverlay}>
            <div className={styles.modal}>
              <h3>Confirm Deletion</h3>
              <p>Are you sure you want to delete farmer <strong>{farmerToDelete.name}</strong>?</p>
              <p>This action cannot be undone.</p>

              <div className={styles.detailActions}>
                <button
                  className={styles.reject}
                  onClick={() => deleteFarmer(farmerToDelete.id, farmerToDelete.name)}
                >
                  Yes, Delete
                </button>
                <button
                  className={styles.close}
                  onClick={cancelDelete}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
        {/* Zoom Modal */}
        {zoomedImage && (
          <div className={styles.zoomOverlay} onClick={() => setZoomedImage(null)}>
            <div className={styles.zoomModal} onClick={(e) => e.stopPropagation()}>
              <button className={styles.closeZoom} onClick={() => setZoomedImage(null)}>✖</button>
              <img src={zoomedImage} alt="Zoomed" className={styles.zoomImage} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;