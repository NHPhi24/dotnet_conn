const API_BASE_URL = "http://localhost:5004";

const fetchAPI = async (url, options = {}) => {
  try {
    console.log('Fetching:', url, 'Options:', options);
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });
    
    console.log('Response status:', response.status);
    
    // Xử lý các status code khác nhau
    if (response.status === 404) {
      throw new Error(`Not Found: ${response.status}`);
    }
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // DELETE request có thể không trả về body
    if (response.status === 204 || options.method === 'DELETE') {
      return null;
    }
    
    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};


const userAPI = { 
    //Lấy toàn bộ user
    getAll: async () => { 
        return await fetchAPI(`${API_BASE_URL}/api/users`);
    },
    //Lấy user theo id 
    getById: async (id) => { 
        return await fetchAPI(`${API_BASE_URL}/api/users/${id}`);
    },
    //Tạo mới user
    create: async (userData) => {
        return await fetchAPI(`${API_BASE_URL}/api/users`, {
            method: 'POST',
            body: JSON.stringify(userData)
        })
    },
    
    //Cập nhật user
    update: async (id, userData) => { 
        return await fetchAPI(`${API_BASE_URL}/api/users/${id}`,{
            method: 'PUT',
            body: JSON.stringify(userData)
        })
    },

    //Xoá user
    delete: async (id) => { 
        return await fetchAPI(`${API_BASE_URL}/api/users/${id}`,{
            method: 'DELETE'
        })
    }
}
export default userAPI;