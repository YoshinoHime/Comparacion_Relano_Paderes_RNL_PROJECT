import AxiosInstance from "./AxiosInstance";

const PositionService = {
  dashboardStats: async () => {
    const response = await AxiosInstance.get("/position/dashboardStats");
    return response;
  },

  loadPositions: async (params?: Record<string, string | number>) => {
    const response = await AxiosInstance.get("/position/loadPositions", { params });
    return response;
  },

  loadTrashedPositions: async (params?: Record<string, string | number>) => {
    const response = await AxiosInstance.get("/position/loadTrashedPositions", { params });
    return response;
  },

  loadAllPositions: async () => {
    const response = await AxiosInstance.get("/position/loadAllPositions");
    return response;
  },

  getPosition: async (positionId: string | number) => {
    const response = await AxiosInstance.get(`/position/getPosition/${positionId}`);
    return response;
  },

  storePosition: async (data: object) => {
    const response = await AxiosInstance.post("/position/storePosition", data);
    return response;
  },

  updatePosition: async (positionId: string | number, data: object) => {
    const response = await AxiosInstance.put(`/position/updatePosition/${positionId}`, data);
    return response;
  },

  destroyPosition: async (positionId: string | number) => {
    const response = await AxiosInstance.delete(`/position/destroyPosition/${positionId}`);
    return response;
  },

  restorePosition: async (positionId: string | number) => {
    const response = await AxiosInstance.post(`/position/restorePosition/${positionId}`);
    return response;
  },
};

export default PositionService;
