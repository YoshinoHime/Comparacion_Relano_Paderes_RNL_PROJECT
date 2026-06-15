import AxiosInstance from "./AxiosInstance";

const UserService = {
  loadUsers: async () => {
    const response = await AxiosInstance.get("/user/loadUsers");
    return response;
  },

  storeUser: async (data: object) => {
    const response = await AxiosInstance.post("/user/storeUser", data);
    return response;
  },

  updateUser: async (userId: string | number, data: object) => {
    const response = await AxiosInstance.put(`/user/updateUser/${userId}`, data);
    return response;
  },

  destroyUser: async (userId: string | number) => {
    const response = await AxiosInstance.delete(`/user/destroyUser/${userId}`);
    return response;
  },
};

export default UserService;
