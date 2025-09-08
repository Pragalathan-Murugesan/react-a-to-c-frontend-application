import { AppConstants } from "../constants/appConstants"
export const storage = {
  setEmail(email: string) {
    localStorage.setItem(AppConstants.EMAIL_KEY, email);
  },
 setFarmerStatus(email: string) {
    localStorage.setItem(AppConstants.FARMER_EMAIL_KEY, email);
  },
getEmail(): string | null {
    return localStorage.getItem(AppConstants.EMAIL_KEY);
  },
  getFarmerStatus(): string | null {
    return localStorage.getItem(AppConstants.FARMER_EMAIL_KEY);
  },
   setExpiredTime(expiredAt: string) {
    localStorage.setItem(AppConstants.TOKEN_EXPIRED_TIME, expiredAt);
  },
 getExpiredTime(): string | null {
    return localStorage.getItem(AppConstants.TOKEN_EXPIRED_TIME);
  },
  removeEmail() {
    localStorage.removeItem(AppConstants.EMAIL_KEY);
  },

  setToken(token: string) {
    localStorage.setItem(AppConstants.TOKEN_KEY, token);
  },
setRole(role: string) {
    localStorage.setItem(AppConstants.ROLE, role);
  },
  getToken(): string | null {
    return localStorage.getItem(AppConstants.TOKEN_KEY);
  },
  getRole(): string | null {
    return localStorage.getItem(AppConstants.ROLE);
  },
  removeToken() {
    localStorage.removeItem(AppConstants.TOKEN_KEY);
  },

  clearAuth() {
    localStorage.removeItem(AppConstants.EMAIL_KEY);
    localStorage.removeItem(AppConstants.TOKEN_KEY);
    localStorage.removeItem(AppConstants.TOKEN_EXPIRED_TIME);
  },
    clearAll() {
    localStorage.clear();
  }
};
