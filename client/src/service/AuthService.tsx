import AxiosInstance from "./AxiosInstance";

const AuthService = {
  login: async (data: { username: string; password: string }) => {
    const response = await AxiosInstance.post("/auth/login", data);
    return response;
  },

  logout: async () => {
    const response = await AxiosInstance.post("/auth/logout");
    return response;
  },

  me: async () => {
    const response = await AxiosInstance.get("/auth/me");
    return response;
  },

  updateProfile: async (data: object) => {
    const response = await AxiosInstance.put("/auth/profile", data);
    return response;
  },

  changePassword: async (data: object) => {
    const response = await AxiosInstance.put("/auth/change-password", data);
    return response;
  },

  updateProfilePicture: async (formData: FormData) => {
    const response = await AxiosInstance.post("/auth/profile-picture", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response;
  },
};

export default AuthService;
