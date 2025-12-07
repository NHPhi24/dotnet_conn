import { useState, useEffect } from "react";
import userAPI from "./services/api";
import "./App.css";

function App() {
  //States
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");

  //lấy danh sách users
  const fetchUsers = async () => { 
    try {
      setLoading(true);
      const data = await userAPI.getAll(); 
      setUsers(data);
    } catch (err) {
      console.log("Lỗi khi lấy người dùng: ", err);
      alert('Không thế kết nối với API')
    } finally {
      setLoading(false);
    }
  }
  // Tạo user
  const createUser = async () => {
    if(!name.trim() || !email.trim()) {
      alert("Vui lòng nhập đầy đủ thông tin người dùng")
      return;
    }
    try {
      await userAPI.create({ name, email });
      setName("");
      setEmail("");
      fetchUsers();
      alert('Thêm người dùng thành công!')
    } catch (err) {
      console.log('Lỗi khi tạo người dùng: ', err);
      alert('Không thể tạo người dùng')
    }
  }

  // Xóa user 
  const deleteUser = async (id) => { 
    if(!window.confirm("Bạn có chắc chắn muốn xóa người dùng này?")) return; 
    try {
      await userAPI.delete(id);
      setUsers(prevUsers => prevUsers.filter(user => user.id !== id));
      alert("Xóa user thành công!");
    } catch (err) {
      console.log("Lỗi khi xóa người dùng:", err);
      alert("Không thể xóa người dùng")
    }
  }

  // Sửa user
  const startEdit = async(user) => { 
    setEditingId(user.id);
    setEditName(user.name);
    setEditEmail(user.email);
  }

  const updateUser = async(id) => {
    if(!editName.trim() || !editEmail.trim()) { 
      alert("Vui lòng nhập đày đủ thông tin người dùng");
      return;
    }
    try {
      await userAPI.update(id, {name: editName, email: editEmail});
      setEditingId(null);
      fetchUsers();
      alert("Cập nhật người dùng thành công!");
    } catch (err) {
      console.log("Lôi khi cập nhật người dùng", err);
      alert("Không thể cập nhật người dùng")
    }
  }

  // Hủy chỉnh sửa
  const cancelEdit = () => { 
    setEditingId(null);
    setEditName("");
    setEditEmail("");
  }

  const UserCard = ({user}) => {
    const isEditing = user.id === editingId;
    return (
      <div className="user-card">
        {isEditing ? (
          <div className="edit-form-container">
            <h4 className="edit-title">Chỉnh sửa người dùng</h4>
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="edit-input"
            />

            <input
              type="email"
              value={editEmail}
              onChange={(e) => setEditEmail(e.target.value)}
              className="edit-input"
            />
            <div className="edit-buttons">
              <button
                onClick={() => updateUser(user.id)}
                className="save-button"
              >
                Lưu
              </button>
              <button
                onClick={cancelEdit}
                className="cancel-button"
              >
                Hủy
              </button>
            </div>
          </div>
        ): (
          // Hiển thị thông tin user
          <div className="user-content">
            <div className="user-info">
              <div className="user-details">
                <div className="user-avatar">
                  {user.id}
                </div>
                <div>
                  <h4 className="user-name">{user.name}</h4>
                  <p className="user-email">{user.email}</p>
                </div>
              </div>
            </div>
            <div className="actions-container">
              <button
                onClick={() => startEdit(user)}
                className="edit-button"
              >
                sửa
              </button>
              <button
                onClick={() => deleteUser(user.id)}
                className="delete-button"
              >
                xóa
              </button>
            </div>
          </div>
        )}
      </div>
    )
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="app-container">
      <h1 className="app-title">Quản lý Người dùng</h1>
      
      {/* Form thêm user mới */}
      <div className="add-user-form">
        <h3 className="form-title">Thêm người dùng mới</h3>
        
        <div style={{ marginBottom: '15px' }}>
          <input
            type="text"
            placeholder="Nhập tên"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input-field"
          />
          
          <input
            type="email"
            placeholder="Nhập email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input-field"
          />
        </div>
        
        <button 
          onClick={createUser}
          className="primary-button"
        >
          Thêm User
        </button>
      </div>
      
      {/* Danh sách users */}
      <div>
        <div className="users-header">
          <h3 className="users-title">Danh sách người dùng</h3>
          <div className="users-count">
            Tổng: {users.length} user{users.length !== 1 ? 's' : ''}
          </div>
        </div>
        
        {loading ? (
          <div className="loading-container">
            <p>Đang tải dữ liệu...</p>
          </div>
        ) : users.length === 0 ? (
          <div className="empty-container">
            <p className="empty-message">
              Chưa có người dùng nào. Hãy thêm người dùng!
            </p>
          </div>
        ) : (
          <div>
            {users.map(user => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;