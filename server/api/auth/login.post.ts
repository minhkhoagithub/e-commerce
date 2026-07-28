export default defineEventHandler(async (event) => {
  // 1. Đọc dữ liệu body từ request (email, password mà user gửi lên)
  const body = await readBody(event)

  // 2. MOCK DATA: Giả lập database có 1 user tên là "admin"
  const mockUser = {
    email: 'admin@gmail.com',
    password: '123' // Trong thực tế password phải được mã hóa (hash)
  }

  // 3. LOGIC KIỂM TRA (VALIDATION)
  if (!body.email || !body.password) {
    // Trả về lỗi 400 (Bad Request) nếu thiếu thông tin
    throw createError({
      statusCode: 400,
      statusMessage: 'Vui lòng nhập đầy đủ Email và Mật khẩu!',
    })
  }

  if (body.email !== mockUser.email || body.password !== mockUser.password) {
    // Trả về lỗi 401 (Unauthorized) nếu sai thông tin
    throw createError({
      statusCode: 401,
      statusMessage: 'Email hoặc mật khẩu không chính xác!',
    })
  }

  // 4. TRẢ VỀ KẾT QUẢ THÀNH CÔNG
  // Nếu pass qua hết các kiểm tra trên, trả về token giả
  return {
    message: 'Đăng nhập thành công!',
    token: 'fake-jwt-token-abc-123',
    user: {
      name: 'Admin User',
      email: mockUser.email
    }
  }
})
