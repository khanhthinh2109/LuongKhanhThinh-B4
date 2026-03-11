# ============================================
# CURL COMMANDS - ROLE & USER CRUD
# Base URL
BASE_URL="http://localhost:3000/api"

# ============================================
# ROLE CRUD OPERATIONS
# ============================================

# ----------------------------------------
# CREATE ROLE - Tạo vai trò mới
# ----------------------------------------
curl -X POST $BASE_URL/roles \
  -H "Content-Type: application/json" \
  -d '{
    "id": "r4",
    "name": "Kiểm duyệt viên",
    "description": "Kiểm duyệt nội dung người dùng"
  }'

# ----------------------------------------
# READ ROLES - Lấy danh sách vai trò
# ----------------------------------------
# Get all roles
curl -X GET $BASE_URL/roles

# Get role by id
curl -X GET $BASE_URL/roles/r1

# Get users by role id
curl -X GET $BASE_URL/roles/r1/users

# Get active users by role id
curl -X GET "$BASE_URL/roles/r1/users?status=true"

# ----------------------------------------
# UPDATE ROLE - Cập nhật vai trò
# ----------------------------------------
curl -X PUT $BASE_URL/roles/r4 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Moderator",
    "description": "Kiểm duyệt và quản lý bình luận"
  }'

# ----------------------------------------
# DELETE ROLE - Xóa vai trò
# ----------------------------------------
curl -X DELETE $BASE_URL/roles/r4

# ============================================
# USER CRUD OPERATIONS
# ============================================

# ----------------------------------------
# CREATE USER - Tạo người dùng mới
# ----------------------------------------
curl -X POST $BASE_URL/users \
  -H "Content-Type: application/json" \
  -d '{
    "username": "newuser",
    "password": "123456",
    "email": "newuser@gmail.com",
    "fullName": "Người Mới",
    "avatarUrl": "https://i.sstatic.net/l60Hf.png",
    "status": true,
    "roleId": "r3"
  }'

# ----------------------------------------
# READ USERS - Lấy danh sách người dùng
# ----------------------------------------
# Get all users
curl -X GET $BASE_URL/users

# Get active users only
curl -X GET "$BASE_URL/users?status=true"

# Get users by role
curl -X GET "$BASE_URL/users?roleId=r2"

# Pagination
curl -X GET "$BASE_URL/users?page=1&limit=5"

# Combined filters
curl -X GET "$BASE_URL/users?status=true&roleId=r3&page=1&limit=10"

# Get user by username
curl -X GET $BASE_URL/users/nguyenvana

# ----------------------------------------
# UPDATE USER - Cập nhật người dùng
# ----------------------------------------
curl -X PUT $BASE_URL/users/newuser \
  -H "Content-Type: application/json" \
  -d '{
    "email": "updated@gmail.com",
    "fullName": "Tên Đã Cập Nhật",
    "avatarUrl": "https://new-avatar.png",
    "status": false,
    "roleId": "r2"
  }'

# ----------------------------------------
# DELETE USER - Xóa người dùng
# ----------------------------------------
curl -X DELETE $BASE_URL/users/newuser

# ============================================
# ADDITIONAL OPERATIONS
# ============================================

# ----------------------------------------
# LOGIN - Đăng nhập
# ----------------------------------------
curl -X POST $BASE_URL/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "nguyenvana",
    "password": "123456"
  }'

# Save token to variable
# TOKEN=$(curl -s -X POST $BASE_URL/auth/login \
#   -H "Content-Type: application/json" \
#   -d '{"username": "nguyenvana", "password": "123456"}' \
#   | jq -r '.token')

# ----------------------------------------
# CHANGE PASSWORD - Đổi mật khẩu
# ----------------------------------------
curl -X PUT $BASE_URL/users/nguyenvana/change-password \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "oldPassword": "123456",
    "newPassword": "newpass123"
  }'

# ----------------------------------------
# INCREMENT LOGIN COUNT - Tăng số lần đăng nhập
# ----------------------------------------
curl -X POST $BASE_URL/users/nguyenvana/login \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"

# ============================================
# API ENDPOINTS SUMMARY
# ============================================

# ROLE ENDPOINTS:
# POST   /api/roles           - Create role
# GET    /api/roles           - Get all roles
# GET    /api/roles/:id       - Get role by id
# GET    /api/roles/:id/users - Get users by role id
# PUT    /api/roles/:id       - Update role
# DELETE /api/roles/:id       - Delete role

# USER ENDPOINTS:
# POST   /api/users           - Create user
# GET    /api/users           - Get all users (with filters)
# GET    /api/users/:username - Get user by username
# PUT    /api/users/:username - Update user
# DELETE /api/users/:username - Delete user

# AUTH ENDPOINTS:
# POST   /api/auth/login              - Login
# PUT    /api/users/:username/change-password - Change password
# POST   /api/users/:username/login   - Increment login count

# QUERY PARAMS FOR /api/users:
# - status  : true/false (filter by status)
# - roleId  : r1/r2/r3 (filter by role)
# - page    : page number
# - limit   : items per page
