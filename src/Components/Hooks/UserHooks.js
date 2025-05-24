import { useEffect, useState } from "react";
import { APIClient, setAuthorization } from "../../helpers/api_helper";

const api = new APIClient();

const useProfile = () => {
  const [loading, setLoading] = useState(true);
  const [userProfile, setUserProfile] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const authUser = sessionStorage.getItem("authUser");
        if (authUser) {
          const userData = JSON.parse(authUser);
          setToken(userData.token);

          // Set authorization token before making the request
          setAuthorization(userData.token);

          const response = await api.get("/auth/profile");
          if (response.success) {
            setUserProfile(response.data);
          }
        }
      } catch (error) {
        console.error("Failed to fetch profile:", error);
        // If we get MISSING_TOKEN error, try to recover by setting token again
        if (error?.msg === "MISSING_TOKEN") {
          const authUser = sessionStorage.getItem("authUser");
          if (authUser) {
            const userData = JSON.parse(authUser);
            setAuthorization(userData.token);
          }
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  return { userProfile, loading, token };
};

export { useProfile };
