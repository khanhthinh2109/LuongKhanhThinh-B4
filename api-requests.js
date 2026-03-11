// ============================================
// CRUD API REQUESTS - ROLE & USER
// ============================================

// Base URL (cập nhật theo server của bạn)
const BASE_URL = 'http://localhost:3000/api';

// ============================================
// ROLE CRUD OPERATIONS
// ============================================

// ----------------------------------------
// CREATE ROLE - Tạo vai trò mới
// ----------------------------------------
/**
 * POST /api/roles
 *
 * Request Body:
 {
   "id": "r4",
   "name": "Moderator",
   "description": "Kiểm duyệt nội dung"
 }
 *
 * Response: Role object đã tạo
 */
async function createRole(roleData) {
  const response = await fetch(`${BASE_URL}/roles`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(roleData)
  });
  return response.json();
}

// ----------------------------------------
// READ ROLES - Lấy danh sách vai trò
// ----------------------------------------
/**
 * GET /api/roles
 *
 * Response: Array of all roles
 */
async function getAllRoles() {
  const response = await fetch(`${BASE_URL}/roles`);
  return response.json();
}

/**
 * GET /api/roles/:id
 *
 * Response: Single role object
 */
async function getRoleById(roleId) {
  const response = await fetch(`${BASE_URL}/roles/${roleId}`);
  return response.json();
}

/**
 * GET /api/roles/:id/users
 *
 * Query params (optional):
 * - status: true/false (lọc theo trạng thái)
 *
 * Response: Array of users belonging to the role
 */
async function getUsersByRoleId(roleId, params = {}) {
  const queryString = new URLSearchParams(params).toString();
  const url = queryString
    ? `${BASE_URL}/roles/${roleId}/users?${queryString}`
    : `${BASE_URL}/roles/${roleId}/users`;
  const response = await fetch(url);
  return response.json();
}

// ----------------------------------------
// UPDATE ROLE - Cập nhật vai trò
// ----------------------------------------
/**
 * PUT /api/roles/:id
 *
 * Request Body:
 {
   "name": "Moderator Updated",
   "description": "Kiểm duyệt và quản lý bình luận"
 }
 *
 * Response: Updated role object
 */
async function updateRole(roleId, roleData) {
  const response = await fetch(`${BASE_URL}/roles/${roleId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(roleData)
  });
  return response.json();
}

// ----------------------------------------
// DELETE ROLE - Xóa vai trò
// ----------------------------------------
/**
 * DELETE /api/roles/:id
 *
 * Response: Success message
 */
async function deleteRole(roleId) {
  const response = await fetch(`${BASE_URL}/roles/${roleId}`, {
    method: 'DELETE'
  });
  return response.json();
}

// ============================================
// USER CRUD OPERATIONS
// ============================================

// ----------------------------------------
// CREATE USER - Tạo người dùng mới
// ----------------------------------------
/**
 * POST /api/users
 *
 * Request Body:
 {
   "username": "newuser",
   "password": "123456",
   "email": "newuser@gmail.com",
   "fullName": "Người Mới",
   "avatarUrl": "https://i.sstatic.net/l60Hf.png",
   "status": true,
   "roleId": "r3"
 }
 *
 * Response: User object đã tạo (không bao gồm password)
 */
async function createUser(userData) {
  const response = await fetch(`${BASE_URL}/users`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(userData)
  });
  return response.json();
}

// ----------------------------------------
// READ USERS - Lấy danh sách người dùng
// ----------------------------------------
/**
 * GET /api/users
 *
 * Query params (optional):
 * - status: true/false (lọc theo trạng thái)
 * - roleId: r1/r2/r3 (lọc theo vai trò)
 * - page: số trang
 * - limit: số lượng/trang
 *
 * Response: Array of users (không bao gồm password)
 */
async function getAllUsers(params = {}) {
  const queryString = new URLSearchParams(params).toString();
  const url = queryString ? `${BASE_URL}/users?${queryString}` : `${BASE_URL}/users`;
  const response = await fetch(url);
  return response.json();
}

/**
 * GET /api/users/:username
 *
 * Response: Single user object
 */
async function getUserByUsername(username) {
  const response = await fetch(`${BASE_URL}/users/${username}`);
  return response.json();
}

// ----------------------------------------
// UPDATE USER - Cập nhật người dùng
// ----------------------------------------
/**
 * PUT /api/users/:username
 *
 * Request Body:
 {
   "email": "updated@gmail.com",
   "fullName": "Tên Đã Cập Nhật",
   "avatarUrl": "https://new-avatar.png",
   "status": false,
   "roleId": "r2"
 }
 *
 * Note: Username không được phép thay đổi
 *
 * Response: Updated user object
 */
async function updateUser(username, userData) {
  const response = await fetch(`${BASE_URL}/users/${username}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(userData)
  });
  return response.json();
}

// ----------------------------------------
// DELETE USER - Xóa người dùng
// ----------------------------------------
/**
 * DELETE /api/users/:username
 *
 * Response: Success message
 */
async function deleteUser(username) {
  const response = await fetch(`${BASE_URL}/users/${username}`, {
    method: 'DELETE'
  });
  return response.json();
}

// ============================================
// ADDITIONAL OPERATIONS
// ============================================

// ----------------------------------------
// USER LOGIN - Đăng nhập
// ----------------------------------------
/**
 * POST /api/auth/login
 *
 * Request Body:
 {
   "username": "nguyenvana",
   "password": "123456"
 }
 *
 * Response:
 {
   "success": true,
   "token": "jwt_token_here",
   "user": { ... }
 }
 */
async function login(username, password) {
  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ username, password })
  });
  return response.json();
}

// ----------------------------------------
// CHANGE PASSWORD - Đổi mật khẩu
// ----------------------------------------
/**
 * PUT /api/users/:username/change-password
 *
 * Headers:
 * Authorization: Bearer <token>
 *
 * Request Body:
 {
   "oldPassword": "123456",
   "newPassword": "newpass123"
 }
 *
 * Response: Success message
 */
async function changePassword(username, oldPassword, newPassword, token) {
  const response = await fetch(`${BASE_URL}/users/${username}/change-password`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ oldPassword, newPassword })
  });
  return response.json();
}

// ----------------------------------------
// UPDATE LOGIN COUNT - Cập nhật số lần đăng nhập
// ----------------------------------------
/**
 * POST /api/users/:username/login
 *
 * Headers:
 * Authorization: Bearer <token>
 *
 * Response: User object với loginCount đã tăng
 */
async function incrementLoginCount(username, token) {
  const response = await fetch(`${BASE_URL}/users/${username}/login`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  return response.json();
}

// ============================================
// EXAMPLE USAGE
// ============================================

// Role Examples
async function roleExamples() {
  // Create role
  const newRole = await createRole({
    id: "r4",
    name: "Kiểm duyệt viên",
    description: "Kiểm duyệt nội dung người dùng"
  });

  // Get all roles
  const allRoles = await getAllRoles();

  // Get role by id
  const role = await getRoleById("r1");

  // Get users by role id
  const roleUsers = await getUsersByRoleId("r1");
  const activeRoleUsers = await getUsersByRoleId("r1", { status: true });

  // Update role
  const updatedRole = await updateRole("r4", {
    name: "Moderator",
    description: "Kiểm duyệt và quản lý bình luận"
  });

  // Delete role
  const result = await deleteRole("r4");
}

// User Examples
async function userExamples() {
  // Create user
  const newUser = await createUser({
    username: "newuser",
    password: "123456",
    email: "newuser@gmail.com",
    fullName: "Người Mới",
    avatarUrl: "https://i.sstatic.net/l60Hf.png",
    status: true,
    roleId: "r3"
  });

  // Get all users
  const allUsers = await getAllUsers();

  // Get active users only
  const activeUsers = await getAllUsers({ status: true });

  // Get users by role
  const editors = await getAllUsers({ roleId: "r2" });

  // Pagination
  const page1 = await getAllUsers({ page: 1, limit: 5 });

  // Get user by username
  const user = await getUserByUsername("nguyenvana");

  // Update user
  const updatedUser = await updateUser("nguyenvana", {
    email: "vana.updated@gmail.com",
    fullName: "Nguyễn Văn A Updated",
    status: false
  });

  // Delete user
  const result = await deleteUser("newuser");

  // Login
  const loginResult = await login("nguyenvana", "123456");

  // Change password
  if (loginResult.token) {
    await changePassword("nguyenvana", "123456", "newpass123", loginResult.token);
  }
}

// Export for use in modules
export {
  // Role methods
  createRole,
  getAllRoles,
  getRoleById,
  getUsersByRoleId,
  updateRole,
  deleteRole,

  // User methods
  createUser,
  getAllUsers,
  getUserByUsername,
  updateUser,
  deleteUser,

  // Auth methods
  login,
  changePassword,
  incrementLoginCount
};
