import api from "./Axios";

export const createCampaign = async (campaignData) => {
  try {
    const response = await api.post("/campaigns", campaignData);
    return response.data;
  } catch (error) {
    if (error.response) {
      return error.response.data;
    } else {
      return { error: error.message };
    }
  }
};

export const getCampaigns = async (queryString = "") => {
  try {
    const url = queryString ? `/campaigns?${queryString}` : "/campaigns";
    const response = await api.get(url);
    return response.data;
  } catch (error) {
    if (error.response) {
      return error.response.data;
    } else {
      return { error: error.message };
    }
  }
};

export const getCampaignById = async (id) => {
  try {
    const response = await api.get(`/campaigns/${id}`);
    return response.data;
  } catch (error) {
    if (error.response) {
      return error.response.data;
    } else {
      return { error: error.message };
    }
  }
};

export const updateCampaign = async (id, campaignData) => {
  try {
    const response = await api.put(`/campaigns/${id}`, campaignData);
    return response.data;
  } catch (error) {
    if (error.response) {
      return error.response.data;
    } else {
      return { error: error.message };
    }
  }
};

export const deleteCampaign = async (id) => {
  try {
    const response = await api.delete(`/campaigns/${id}`);
    return response.data;
  } catch (error) {
    if (error.response) {
      return error.response.data;
    } else {
      return { error: error.message };
    }
  }
};

export const uploadCampaignMedia = async (file) => {
  try {
    const formData = new FormData();
    formData.append("file", file);
    
    const response = await api.post("/campaigns/media", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    if (error.response) {
      return error.response.data;
    } else {
      return { error: error.message };
    }
  }
};
