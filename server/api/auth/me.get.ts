export default defineEventHandler((event) => {
  const token = getCookie(event, 'auth_token')

  if (!token) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Chưa đăng nhập'
    })
  }

  return {
    name: 'Admin User',
    email: 'admin@gmail.com'
  }
})