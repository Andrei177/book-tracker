import { useEffect } from "react";
import { useLocation } from "react-router";
import ga4 from "react-ga4";

const MEASUREMENT_ID = "G-VBR32NKF24";

export const useGoogleAnalytics = () => {
  const location = useLocation();

  useEffect(() => {
    if (process.env.NODE_ENV === "production") {
      ga4.initialize(MEASUREMENT_ID);
    }
  }, []);

  useEffect(() => {
    if (process.env.NODE_ENV === "production") {
      ga4.send("pageview");
    }
  }, [location]);
};
