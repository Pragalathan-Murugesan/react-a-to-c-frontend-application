import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { storage } from "../utils/storage";

const SessionRedirect = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const expiredTime = Number(storage.getExpiredTime()); // seconds
    const now = Date.now();

    if (!expiredTime || now >= expiredTime * 1000) {
      navigate("/"); // expired → landing
    } else {
      navigate("/admin/dashboard"); // valid → dashboard
    }
  }, [navigate]);

  return null; // nothing to render
};

export default SessionRedirect;
