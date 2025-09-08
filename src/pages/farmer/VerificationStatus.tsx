import React, { useEffect, useMemo, useState } from "react";
import styles from "../../styles/farmer/VerificationStatus.module.css";
import ApiEndpoints from "../../api/ApiEndpoints";
import { AuthApi } from "../../api/AuthApi";
import { storage } from "../../utils/storage";
import { AppConstants } from "../../constants/appConstants";
import { useNavigate } from "react-router-dom";

const VerificationStatus: React.FC = () => {
  const steps = [
    { key: "signup", label: "Signup submitted" },
    { key: "verification", label: "Verification pending" },
    { key: "approval", label: "Awaiting admin approval" },
  ];

  // indexes: 0..steps.length-1
  const [currentLine, setCurrentLine] = useState(0); // how far the line has filled
  const [currentStep, setCurrentStep] = useState(0); // which circle is active

  const navigate = useNavigate();

  // width of the fill line in %
  const fillPercent = useMemo(() => {
    const maxIndex = Math.max(steps.length - 1, 1);
    const clamped = Math.min(Math.max(currentLine, 0), maxIndex);
    return (clamped / maxIndex) * 100;
  }, [currentLine, steps.length]);

  useEffect(() => {
    let stepIndex = 0;

    const animate = () => {
      if (stepIndex > 0) setCurrentLine(stepIndex);

      setTimeout(() => {
        setCurrentStep(stepIndex);
        stepIndex++;

        if (stepIndex < steps.length)
        {
          setTimeout(animate, 1200);
        } else
        {
          setTimeout(() => {
            setCurrentStep(steps.length);
            setCurrentLine(steps.length - 1);
            checkFarmerStatus();
          }, 600);
        }
      }, 600);
    };

    animate();
  }, []);


  const checkFarmerStatus = async () => {
    try
    {
      const farmerEmailId = storage.getFarmerStatus();
      if (farmerEmailId != null && farmerEmailId != undefined)
      {
        const response = await AuthApi.fetchFarmerStatus(ApiEndpoints.FARMER_STATUS, farmerEmailId,ApiEndpoints.FARMER);
        if (response?.status === 200)
        {
          const status = response.data.data;

          if (status === AppConstants.FARMER_PENDING_STATUS)
          {
            setCurrentStep(2);
            setCurrentLine(1);
            navigate(AppConstants.FARMER_VERIFICATION_ENDPOINT);
          } else if (status === AppConstants.FARMER_APPROVED_STATUS)
          {
            setCurrentStep(3);
            setCurrentLine(2);
            navigate(AppConstants.FARMER_LOGIN_ENDPOINT);
          } else
          {
            setCurrentStep(1);
            setCurrentLine(0);
            // navigate("/");
          }
        }
      } else
      {
        setCurrentStep(0);
        setCurrentLine(0);
        navigate("/");

      }
    } catch (error)
    {
      console.error("Error fetching status:", error);
    }
  };


  return (
    <div className={styles.verificationCard}>
      <h2>Your account is under verification</h2>
      <p>We are reviewing your documents. This may take up to 24 hours.</p>

      <div className={styles.progressWrapper}>
        {/* single background track + single animated fill */}
        <div className={styles.track} />
        <div
          className={styles.fill}
          style={{ width: `${fillPercent}%` }}
          aria-hidden
        />

        {/* evenly spaced steps on top */}
        <div className={styles.steps}>
          {steps.map((step, index) => {
            let state = styles.pending;
            if (index < currentStep) state = styles.done;
            if (index === currentStep) state = styles.active;

            return (
              <div className={`${styles.step} ${state}`} key={step.key}>
                <div className={styles.circle}>
                  {index < currentStep ? "✔" : index + 1}
                </div>
                <span className={styles.label}>{step.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default VerificationStatus;
