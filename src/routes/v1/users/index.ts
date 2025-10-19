import { OpenAPIHono } from '@hono/zod-openapi';
import { UserService } from '../../../services/userService.js';
import { signupRoute, signinRoute, logoutRoute } from './schema.js';
import { authMiddleware, setAuthCookie, clearAuthCookie } from '../../../middleware/auth.js';

const userRouter = new OpenAPIHono();
const userService = new UserService();

// Signup route
userRouter.openapi(signupRoute, async (c) => {
  const { email, password, name } = await c.req.json();
  
  const { user, token } = await userService.signup(email, password, name);
  
  setAuthCookie(c, token);
  
  return c.json({ user, token },200);
});

// Signin route
userRouter.openapi(signinRoute, async (c) => {
  const { email, password } = await c.req.json();
  
  const { user, token } = await userService.signin(email, password);
  
  setAuthCookie(c, token);
  
  return c.json({ user, token },200);
});

// Logout route (protected)
userRouter.openapi(logoutRoute, async (c) => {
  await authMiddleware(c, async () => {});
  
  clearAuthCookie(c);
  
  return c.json({ message: 'Logged out successfully' },200);
});

export default userRouter;