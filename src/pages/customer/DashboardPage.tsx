import React, { useState, useEffect } from "react";
import styles from "../../styles/customer/Dashboard.module.css";
import {
  Milk,
  Leaf,
  Apple,
  Wheat,
  Sprout,
  ShoppingCart,
  Heart,
  HelpCircle,
  Bell,
  User,
  Home,
  Search,
  Menu,
  X,
  Star,
  ChevronDown,
  CreditCard,
  Shield,
  Truck,
  StarHalf,
  Edit3,
  Save,
  MapPin
} from "lucide-react";

// Import your API utilities
import { CustomerApi } from "../../api/customer/CustomerAPI";
import ApiEndpoints from "../../api/ApiEndpoints";
import { storage } from "../../utils/storage";

interface Review {
  comment: string;
  title: string;
  publicName: string;
  createdAt: number;
  rating: number;
}

export interface CustomerProfile {
  id: number;
  firstName: string;
  lastName: string;
  emailId: string;
  mobileNumber: string;
  age: number;
  lat: number;
  lng: number;
  address: string;
}

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  quantity: number;
  soldCount: number;
  farmerId: number;
  category: string;
  imageUrl: string;
  weight: string;
  isActive: boolean;
  farmerName: string;
  farmerEmail: string;
  reviews: Review[];
}

const categories = [
  { name: "All", icon: <Home size={16} /> },
  { name: "Milk", icon: <Milk size={16} /> },
  { name: "Vegetables", icon: <Leaf size={16} /> },
  { name: "Fruits", icon: <Apple size={16} /> },
  { name: "Grains", icon: <Wheat size={16} /> },
];

const Dashboard: React.FC = () => {
  const [customerProfile, setCustomerProfile] = useState<CustomerProfile | null>(null);
  const [updatedProfile, setUpdatedProfile] = useState<Partial<CustomerProfile> | null>(null);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [showProfileModal, setShowProfileModal] = useState<boolean>(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>('');
  const [paymentProcessing, setPaymentProcessing] = useState<boolean>(false);
  const [currentLocation, setCurrentLocation] = useState<{
    latitude: number;
    longitude: number;
    address: string;
  } | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);
  const [cartItems, setCartItems] = useState<number>(0);
  const [wishlistItems, setWishlistItems] = useState<number>(0);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState<boolean>(false);
  const [showProductModal, setShowProductModal] = useState<boolean>(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [storageToken, setStorageToken] = useState<string>("");
  const [profileLoading, setProfileLoading] = useState<boolean>(false);

  // Fetch products from API
  const fetchAllProducts = async (category: string) => {
    try {
      setLoading(true);

      const token = String(storage.getToken());
      setStorageToken(token);

      const response = await CustomerApi.fetchAllProducts(
        ApiEndpoints.CUSTOMER_DASHBOARD,
        token,
        category
      );

      if (response?.data?.data) {
        const farmerProducts: Product[] = response.data.data.map((product: any) => ({
          id: product.id,
          name: product.name,
          description: product.description,
          price: product.price,
          quantity: product.quantity,
          soldCount: product.soldCount,
          farmerId: product.farmerId,
          category: product.category,
          imageUrl: product.imageUrl,
          weight: product.weight,
          isActive: product.isActive,
          farmerName: product.farmerName,
          farmerEmail: product.farmerEmail,
          reviews: product.reviews || []
        }));
        
        setProducts(farmerProducts);
      } else {
        setProducts([]);
      }
    } catch (error: any) {
      console.error("Error fetching products:", error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchCustomerProfile = async () => {
    try {
      setProfileLoading(true);
      const token = String(storage.getToken());
      const getEmail = String(storage.getEmail());
      setStorageToken(token);
      // storage.clearAll();
      const response = await CustomerApi.fetchAllCustomerProfile(
        ApiEndpoints.CUSTOMER_PROFILE,
        token,
        getEmail
      );

      if (response?.data?.data) {
        const profile: CustomerProfile = {
          id: response.data.data.id,
          firstName: response.data.data.firstName,
          lastName: response.data.data.lastName,
          emailId: response.data.data.emailId,
          mobileNumber: response.data.data.mobileNumber,
          age: response.data.data.age,
          lat: response.data.data.lat,
          lng: response.data.data.lng,
          address: response.data.data.address,
        };

        setCustomerProfile(profile);
        setUpdatedProfile(profile);
      } else {
        setCustomerProfile(null);
      }
    } catch (error: any) {
      console.error("Error fetching customer profile:", error);
      setCustomerProfile(null);
    } finally {
      setProfileLoading(false);
    }
  };

  const updateCustomerProfile = async () => {
    try {
      setProfileLoading(true);
      const token = String(storage.getToken());
      
      if (!updatedProfile) return;

      // const response = await CustomerApi.updateCustomerProfile(
      //   ApiEndpoints.CUSTOMER_UPDATE,
      //   updatedProfileen,
      //   token
      // );

      // if (response?.data?.success) {
      //   setCustomerProfile(updatedProfile as CustomerProfile);
      //   setIsEditing(false);
      //   alert("Profile updated successfully!");
      // } else {
      //   alert("Failed to update profile. Please try again.");
      // }
    } catch (error: any) {
      console.error("Error updating customer profile:", error);
      alert("Error updating profile. Please try again.");
    } finally {
      setProfileLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomerProfile();
    fetchAllProducts(selectedCategory);
  }, []);

  const handleProfileEdit = () => {
    setShowProfileModal(true);
  };

  const handleProfileSave = () => {
    updateCustomerProfile();
  };

  const handleInputChange = (field: keyof CustomerProfile, value: string | number) => {
    if (updatedProfile) {
      setUpdatedProfile({
        ...updatedProfile,
        [field]: value
      });
    }
  };

  const getInitials = (firstName: string, lastName: string) => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const searchedProducts = filteredProducts.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const calculateAverageRating = (reviews: Review[]) => {
    if (!reviews || reviews.length === 0) return 0;
    const total = reviews.reduce((sum, review) => sum + review.rating, 0);
    return total / reviews.length;
  };

  const handleAddToCart = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    setCartItems(cartItems + 1);
  };

  const handleAddToWishlist = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    setWishlistItems(wishlistItems + 1);
  };

  const handleBuyNow = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedProduct(product);
    setShowPaymentModal(true);
  };

  const setCategory = (category: string) => {
    fetchAllProducts(category);
    setSelectedCategory(category);
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setShowProductModal(true);
  };

  const handleGetCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setCurrentLocation({
            latitude,
            longitude,
            address: 'Fetching address...'
          });
          
          // Reverse geocode to get address (simplified version)
          fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`)
            .then(response => response.json())
            .then(data => {
              setCurrentLocation({
                latitude,
                longitude,
                address: `${data.city}, ${data.countryName}`
              });
            })
            .catch(() => {
              setCurrentLocation({
                latitude,
                longitude,
                address: 'Location detected (address unavailable)'
              });
            });
        },
        (error) => {
          alert('Unable to get your location. Please enable location services or choose another address.');
          console.error('Geolocation error:', error);
        }
      );
    } else {
      alert('Geolocation is not supported by this browser.');
    }
  };

  const getPaymentMethodName = () => {
    switch(selectedPaymentMethod) {
      case 'card': return 'Card';
      case 'razorpay': return 'Razorpay';
      case 'upi': return 'UPI';
      case 'cod': return 'Cash on Delivery';
      default: return '';
    }
  };

  const handleRazorpayPayment = async () => {
    setPaymentProcessing(true);
    
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // This is a mock implementation for demo purposes
      alert("Payment successful! Your order has been placed.");
      
      // Close modal after successful payment
      setTimeout(() => {
        setShowPaymentModal(false);
        setSelectedProduct(null);
        setPaymentProcessing(false);
        setSelectedPaymentMethod('');
        setCurrentLocation(null);
      }, 1000);
      
    } catch (error) {
      console.error("Payment error:", error);
      alert("Payment failed. Please try again.");
      setPaymentProcessing(false);
    }
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const renderRatingStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<Star key={i} size={16} fill="#FFD700" color="#FFD700" />);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(<StarHalf key={i} size={16} fill="#FFD700" color="#FFD700" />);
      } else {
        stars.push(<Star key={i} size={16} color="#DDD" />);
      }
    }
    
    return stars;
  };

  return (
    <div className={styles.container}>
      {/* Mobile Header */}
      <div className={styles.mobileHeader}>
        <button 
          className={styles.menuToggle}
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        >
          {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <h1 className={styles.mobileLogo}>Farm Fresh</h1>
        <div className={styles.mobileIcons}>
          <div className={styles.cartBadge}>
            <ShoppingCart size={20} />
            {cartItems > 0 && <span className={styles.badge}>{cartItems}</span>}
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <aside className={`${styles.sidebar} ${isSidebarOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.sidebarContent}>
          <h2 className={styles.logo}>Farm Fresh</h2>
          <div className={styles.userProfile} onClick={handleProfileEdit}>
            {customerProfile ? (
              <div className={styles.profileAvatar}>
                {getInitials(customerProfile.firstName, customerProfile.lastName)}
              </div>
            ) : (
              <img src="https://randomuser.me/api/portraits/men/1.jpg" alt="User" />
            )}
            <div>
              <h3>{customerProfile ? `${customerProfile.firstName} ${customerProfile.lastName}` : 'Loading...'}</h3>
              <p>{customerProfile?.emailId || 'user@example.com'}</p>
            </div>
            <button 
              className={styles.editProfileBtn}
              onClick={handleProfileEdit}
            >
              <Edit3 size={14} />
            </button>
          </div>
          
          <div className={styles.searchContainer}>
            <Search size={16} />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={styles.searchInput}
            />
          </div>
          
          <ul className={styles.menu}>
            {categories.map((cat) => (
              <li
                key={cat.name}
                className={
                  selectedCategory === cat.name ? styles.activeCategory : ""
                }
                onClick={() => setCategory(cat.name)}
              >
                {cat.icon} <span>{cat.name}</span>
              </li>
            ))}
          </ul>
          
          <ul className={styles.bottomMenu}>
            <li>
              <div className={styles.menuItemWithBadge}>
                <ShoppingCart size={16} /> <span>Orders</span>
                {cartItems > 0 && <span className={styles.smallBadge}>{cartItems}</span>}
              </div>
            </li>
            <li>
              <div className={styles.menuItemWithBadge}>
                <Heart size={16} /> <span>Wishlist</span>
                {wishlistItems > 0 && <span className={styles.smallBadge}>{wishlistItems}</span>}
              </div>
            </li>
            <li>
              <HelpCircle size={16} /> <span>Support</span>
            </li>
            <li onClick={() => alert("Dashboard would show here")}>
              <Home size={16} /> <span>Dashboard</span>
            </li>
          </ul>
        </div>
      </aside>

      {/* Main Content */}
      <main className={styles.main}>
        {/* Header */}
        <header className={styles.header}>
          <div className={styles.searchBar}>
            <Search size={18} />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={styles.searchInput}
            />
          </div>
          
          <select
            value={selectedCategory}
            onChange={(e) => setCategory(e.target.value)}
            className={styles.categoryDropdown}
          >
            {categories.map((cat) => (
              <option key={cat.name} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
          
          <div className={styles.headerIcons}>
            <div className={styles.iconWithBadge}>
              <Bell size={20} />
              <span className={styles.badge}>3</span>
            </div>
            <div className={styles.iconWithBadge}>
              <Heart size={20} />
              <span className={styles.badge}>{wishlistItems}</span>
            </div>
            <div className={styles.iconWithBadge}>
              <ShoppingCart size={20} />
              <span className={styles.badge}>{cartItems}</span>
            </div>
            <div className={styles.userAvatar} onClick={handleProfileEdit}>
              {customerProfile ? (
                <div className={styles.profileAvatarSmall}>
                  {getInitials(customerProfile.firstName, customerProfile.lastName)}
                </div>
              ) : (
                <img src="https://randomuser.me/api/portraits/men/1.jpg" alt="User" />
              )}
              <ChevronDown size={14} />
            </div>
          </div>
        </header>

        {/* Category Filters */}
        <div className={styles.categoryFilters}>
          {categories.map((cat) => (
            <button
              key={cat.name}
              className={`${styles.categoryFilter} ${
                selectedCategory === cat.name ? styles.activeFilter : ""
              }`}
              onClick={() => setCategory(cat.name)}
            >
              {cat.icon}
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Loading State */}
        {loading && (
          <div className={styles.loading}>
            <div className={styles.spinner}></div>
            <p>Loading fresh products...</p>
          </div>
        )}

        {/* Product Grid */}
        {!loading && (
          <div className={styles.productGrid}>
            {searchedProducts.length > 0 ? (
              searchedProducts.map((product) => {
                const avgRating = calculateAverageRating(product.reviews);
                const reviewCount = product.reviews ? product.reviews.length : 0;
                
                return (
                  <div key={product.id} className={styles.card} onClick={() => handleProductClick(product)}>
                    <div className={styles.cardHeader}>
                      <div 
                        className={styles.wishlistIcon} 
                        onClick={(e) => handleAddToWishlist(product, e)}
                      >
                        <Heart size={18} />
                      </div>
                      <span className={styles.productBadge}>{product.category}</span>
                    </div>
                    <img src={product.imageUrl} alt={product.name} className={styles.productImage} />
                    <h3>{product.name}</h3>
                    <p className={styles.desc}>{product.description}</p>
                    <div className={styles.rating}>
                      {renderRatingStars(avgRating)}
                      <span>({reviewCount})</span>
                    </div>
                    <p className={styles.price}>₹{product.price}</p>
                    <p className={styles.weight}>{product.weight}</p>
                    <p className={styles.qty}>
                      {product.quantity > 5 ? "In Stock" : product.quantity > 0 ? "Low Stock" : "Out of Stock"}
                    </p>
                    <div className={styles.actions}>
                      <button 
                        className={styles.addToCart}
                        onClick={(e) => handleAddToCart(product, e)}
                      >
                        Add to Cart
                      </button>
                      <button 
                        className={styles.buyNow}
                        onClick={(e) => handleBuyNow(product, e)}
                      >
                        Buy Now
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className={styles.noProducts}>
                <p>No products found. Try a different search or category.</p>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Profile Modal */}
      {showProfileModal && (
        <div className={styles.modalOverlay} onClick={() => setShowProfileModal(false)}>
          <div className={styles.profileModal} onClick={(e) => e.stopPropagation()}>
            <button 
              className={styles.closeModal}
              onClick={() => {
                setShowProfileModal(false);
                setIsEditing(false);
                setUpdatedProfile(customerProfile);
              }}
            >
              <X size={20} />
            </button>
            
            <h2>Profile Information</h2>
            
            <div className={styles.profileHeader}>
              <div className={styles.profileAvatarLarge}>
                {customerProfile ? getInitials(customerProfile.firstName, customerProfile.lastName) : 'U'}
              </div>
              <h3>{customerProfile ? `${customerProfile.firstName} ${customerProfile.lastName}` : 'User'}</h3>
              <p>{customerProfile?.emailId || 'user@example.com'}</p>
            </div>

            <div className={styles.profileForm}>
              <div className={styles.formRow}>
                <label>First Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={updatedProfile?.firstName || ''}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    className={styles.formInput}
                  />
                ) : (
                  <div className={styles.formValue}>{customerProfile?.firstName}</div>
                )}
              </div>

              <div className={styles.formRow}>
                <label>Last Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={updatedProfile?.lastName || ''}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    className={styles.formInput}
                  />
                ) : (
                  <div className={styles.formValue}>{customerProfile?.lastName}</div>
                )}
              </div>

              <div className={styles.formRow}>
                <label>Email</label>
                <div className={styles.formValue}>{customerProfile?.emailId}</div>
              </div>

              <div className={styles.formRow}>
                <label>Mobile Number</label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={updatedProfile?.mobileNumber || ''}
                    onChange={(e) => handleInputChange('mobileNumber', e.target.value)}
                    className={styles.formInput}
                  />
                ) : (
                  <div className={styles.formValue}>{customerProfile?.mobileNumber}</div>
                )}
              </div>

              <div className={styles.formRow}>
                <label>Age</label>
                {isEditing ? (
                  <input
                    type="number"
                    value={updatedProfile?.age || ''}
                    onChange={(e) => handleInputChange('age', parseInt(e.target.value) || 0)}
                    className={styles.formInput}
                  />
                ) : (
                  <div className={styles.formValue}>{customerProfile?.age}</div>
                )}
              </div>

              <div className={styles.formRow}>
                <label>Address</label>
                {isEditing ? (
                  <div className={styles.addressInputContainer}>
                    <textarea
                      value={updatedProfile?.address || ''}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      className={styles.formTextarea}
                      rows={3}
                    />
                    <button 
                      className={styles.locationButton}
                      onClick={handleGetCurrentLocation}
                    >
                      <MapPin size={14} />
                      Use Current Location
                    </button>
                  </div>
                ) : (
                  <div className={styles.formValue}>{customerProfile?.address || 'No address provided'}</div>
                )}
              </div>

              <div className={styles.formActions}>
                {isEditing ? (
                  <>
                    <button 
                      className={styles.cancelButton}
                      onClick={() => {
                        setIsEditing(false);
                        setUpdatedProfile(customerProfile);
                      }}
                    >
                      Cancel
                    </button>
                    <button 
                      className={styles.saveButton}
                      onClick={handleProfileSave}
                      disabled={profileLoading}
                    >
                      {profileLoading ? (
                        <div className={styles.smallSpinner}></div>
                      ) : (
                        <>
                          <Save size={16} />
                          Save Changes
                        </>
                      )}
                    </button>
                  </>
                ) : (
                  <button 
                    className={styles.editButton}
                    onClick={() => setIsEditing(true)}
                  >
                    <Edit3 size={16} />
                    Edit Profile
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Product Detail Modal */}
      {showProductModal && selectedProduct && (
        <div className={styles.modalOverlay} onClick={() => setShowProductModal(false)}>
          <div className={styles.productModal} onClick={(e) => e.stopPropagation()}>
            <button 
              className={styles.closeModal}
              onClick={() => setShowProductModal(false)}
            >
              <X size={20} />
            </button>
            
            <div className={styles.productModalContent}>
              <div className={styles.productImageSection}>
                <img src={selectedProduct.imageUrl} alt={selectedProduct.name} />
              </div>
              
              <div className={styles.productDetailsSection}>
                <h2>{selectedProduct.name}</h2>
                <p className={styles.productCategory}>{selectedProduct.category}</p>
                
                <div className={styles.productRating}>
                  {renderRatingStars(calculateAverageRating(selectedProduct.reviews))}
                  <span>({selectedProduct.reviews ? selectedProduct.reviews.length : 0} reviews)</span>
                </div>
                
                <p className={styles.productDescription}>{selectedProduct.description}</p>
                
                <div className={styles.productSpecs}>
                  <div className={styles.spec}>
                    <span>Weight:</span>
                    <span>{selectedProduct.weight}</span>
                  </div>
                  <div className={styles.spec}>
                    <span>Price:</span>
                    <span className={styles.productPrice}>₹{selectedProduct.price}</span>
                  </div>
                  <div className={styles.spec}>
                    <span>Availability:</span>
                    <span className={selectedProduct.quantity > 0 ? styles.inStock : styles.outOfStock}>
                      {selectedProduct.quantity > 0 ? "In Stock" : "Out of Stock"}
                    </span>
                  </div>
                  <div className={styles.spec}>
                    <span>Sold Count:</span>
                    <span>{selectedProduct.soldCount}</span>
                  </div>
                </div>
                
                <div className={styles.farmerInfo}>
                  <h3>Sold by</h3>
                  <p>{selectedProduct.farmerName}</p>
                  <p>{selectedProduct.farmerEmail}</p>
                </div>
                
                <div className={styles.modalActions}>
                  <button 
                    className={styles.addToCart}
                    onClick={(e) => handleAddToCart(selectedProduct, e)}
                  >
                    Add to Cart
                  </button>
                  <button 
                    className={styles.buyNow}
                    onClick={(e) => handleBuyNow(selectedProduct, e)}
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
            
            {/* Reviews Section */}
            <div className={styles.reviewsSection}>
              <h3>Customer Reviews</h3>
              
              {selectedProduct.reviews && selectedProduct.reviews.length > 0 ? (
                <div className={styles.reviewsList}>
                  {selectedProduct.reviews.map((review, index) => (
                    <div key={index} className={styles.reviewItem}>
                      <div className={styles.reviewHeader}>
                        <div className={styles.reviewerInfo}>
                          <h4>{review.publicName}</h4>
                          <div className={styles.reviewRating}>
                            {renderRatingStars(review.rating)}
                          </div>
                        </div>
                        <span className={styles.reviewDate}>
                          {formatDate(review.createdAt)}
                        </span>
                      </div>
                      <h5 className={styles.reviewTitle}>{review.title}</h5>
                      <p className={styles.reviewComment}>{review.comment}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className={styles.noReviews}>No reviews yet for this product.</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Payment Modal */}
      {showPaymentModal && selectedProduct && (
        <div className={styles.modalOverlay} onClick={() => setShowPaymentModal(false)}>
          <div className={styles.paymentModal} onClick={(e) => e.stopPropagation()}>
            <button 
              className={styles.closeModal}
              onClick={() => setShowPaymentModal(false)}
            >
              <X size={20} />
            </button>
            <h2>Review Your Order</h2>
            
            <div className={styles.orderSummary}>
              <img src={selectedProduct.imageUrl} alt={selectedProduct.name} />
              <div className={styles.orderDetails}>
                <h3>{selectedProduct.name}</h3>
                <p>{selectedProduct.description}</p>
                <p className={styles.orderPrice}>₹{selectedProduct.price}</p>
                <p>Quantity: 1</p>
                <p>Weight: {selectedProduct.weight}</p>
              </div>
            </div>

            {/* Delivery Address Section */}
            <div className={styles.addressSection}>
              <h3>Delivery Address</h3>
              <div className={styles.addressOptions}>
                <div className={styles.addressOption}>
                  <input 
                    type="radio" 
                    id="homeAddress" 
                    name="address" 
                    defaultChecked 
                    className={styles.addressRadio}
                  />
                  <label htmlFor="homeAddress" className={styles.addressLabel}>
                    <strong>Home Address</strong>
                    <span>{customerProfile?.address || '123 Main Street, City, State - 600001'}</span>
                  </label>
                </div>
                
                <div className={styles.addressOption}>
                  <input 
                    type="radio" 
                    id="currentLocation" 
                    name="address" 
                    className={styles.addressRadio}
                  />
                  <label htmlFor="currentLocation" className={styles.addressLabel}>
                    <strong>Use Current Location</strong>
                    <span>Detect my current location</span>
                    <button 
                      className={styles.locationButton}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleGetCurrentLocation();
                      }}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 8C9.79 8 8 9.79 8 12C8 14.21 9.79 16 12 16C14.21 16 16 14.21 16 12C16 9.79 14.21 8 12 8ZM20.94 11C20.48 6.83 17.17 3.52 13 3.06V1H11V3.06C6.83 3.52 3.52 6.83 3.06 11H1V13H3.06C3.52 17.17 6.83 20.48 11 20.94V23H13V20.94C17.17 20.48 20.48 17.17 20.94 13H23V11H20.94ZM12 19C8.13 19 5 15.87 5 12C5 8.13 8.13 5 12 5C15.87 5 19 8.13 19 12C19 15.87 15.87 19 12 19Z" fill="currentColor"/>
                      </svg>
                      Get Location
                    </button>
                  </label>
                </div>
              </div>
              
              {currentLocation && (
                <div className={styles.locationDetails}>
                  <p>📍 <strong>Detected Location:</strong></p>
                  <p>Latitude: {currentLocation.latitude.toFixed(6)}</p>
                  <p>Longitude: {currentLocation.longitude.toFixed(6)}</p>
                  <p>{currentLocation.address || 'Address being fetched...'}</p>
                </div>
              )}
            </div>

            <div className={styles.paymentOptions}>
              <h3>Select Payment Method</h3>
              <div className={styles.paymentMethods}>
                <div 
                  className={`${styles.paymentMethod} ${selectedPaymentMethod === 'card' ? styles.selectedPayment : ''}`}
                  onClick={() => setSelectedPaymentMethod('card')}
                >
                  <CreditCard size={20} />
                  <span>Credit/Debit Card</span>
                </div>
                <div 
                  className={`${styles.paymentMethod} ${selectedPaymentMethod === 'razorpay' ? styles.selectedPayment : ''}`}
                  onClick={() => setSelectedPaymentMethod('razorpay')}
                >
                  <img src="https://razorpay.com/assets/razorpay-glyph.svg" alt="Razorpay" />
                  <span>Razorpay</span>
                </div>
                <div 
                  className={`${styles.paymentMethod} ${selectedPaymentMethod === 'upi' ? styles.selectedPayment : ''}`}
                  onClick={() => setSelectedPaymentMethod('upi')}
                >
                  <Shield size={20} />
                  <span>UPI</span>
                </div>
                <div 
                  className={`${styles.paymentMethod} ${selectedPaymentMethod === 'cod' ? styles.selectedPayment : ''}`}
                  onClick={() => setSelectedPaymentMethod('cod')}
                >
                  <Truck size={20} />
                  <span>Cash on Delivery</span>
                </div>
              </div>
            </div>

            <div className={styles.totalSection}>
              <div className={styles.totalRow}>
                <span>Subtotal:</span>
                <span>₹{selectedProduct.price}</span>
              </div>
              <div className={styles.totalRow}>
                <span>Shipping:</span>
                <span>₹40</span>
              </div>
              <div className={styles.totalRow}>
                <span>Tax:</span>
                <span>₹{(selectedProduct.price * 0.05).toFixed(2)}</span>
              </div>
              <div className={styles.totalRow + " " + styles.grandTotal}>
                <span>Total:</span>
                <span>₹{(selectedProduct.price + 40 + (selectedProduct.price * 0.05)).toFixed(2)}</span>
              </div>
            </div>

            {paymentProcessing ? (
              <div className={styles.processingPayment}>
                <div className={styles.spinner}></div>
                <p>Processing your payment...</p>
              </div>
            ) : (
              <button 
                className={styles.payNowBtn} 
                onClick={handleRazorpayPayment}
                disabled={!selectedPaymentMethod}
              >
                {selectedPaymentMethod === 'cod' ? 'Confirm Order' : `Pay with ${getPaymentMethodName()}`}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;