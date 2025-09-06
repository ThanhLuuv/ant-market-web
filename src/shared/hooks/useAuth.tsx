import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { authApi, type LoginRequest, type RegisterRequest } from '../api/auth';
import { type User } from '../types/index';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: RegisterData) => Promise<void>;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
  refreshToken: () => Promise<void>;
  changePassword: (currentPassword: string, newPassword: string) => Promise<void>;
}

interface RegisterData {
  name: string;
  email: string;
  password: string;
  phone?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }){
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const loadUser = async () => {
      try {
        const token = localStorage.getItem('access_token');
        if (token) {
          const response = await authApi.getProfile();
          if (response.success) {
            const userData: User = {
              id: parseInt(response.data.id),
              name: response.data.name,
              email: response.data.email,
              phone: '',
              role: response.data.role as 'student' | 'teacher' | 'admin',
              avatar_url: '',
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            };
            setUser(userData);
          } else {
            localStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');
          }
        }
      } catch (error) {
        console.error('Error loading user:', error);
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
      } finally {
        setIsLoading(false);
      }
    };

    loadUser();
  }, []);

  const login = async (email: string, password: string): Promise<void> => {
    try {
      setIsLoading(true);
      
      const loginData: LoginRequest = {
        email,
        password,
      };

      const response = await authApi.login(loginData);
      
      if (response.success && response.data.token) {
        localStorage.setItem('access_token', response.data.token);
        localStorage.setItem('refresh_token', response.data.token); // Using same token for refresh
        
        const userData: User = {
          id: parseInt(response.data.user.id),
          name: response.data.user.name,
          email: response.data.user.email,
          phone: '',
          role: response.data.user.role as 'student' | 'teacher' | 'admin',
          avatar_url: response.data.user.avatarUrl || '',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
        setUser(userData);
      } else {
        throw new Error('Đăng nhập thất bại');
      }
    } catch (error: any) {
      console.error('Login error:', error);
      throw new Error(error.response?.data?.error?.message || error.message || 'Đăng nhập thất bại');
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData: RegisterData): Promise<void> => {
    try {
      setIsLoading(true);

      const registerData: RegisterRequest = {
        name: userData.name,
        email: userData.email,
        password: userData.password,
        phone: userData.phone,
      };

      const response = await authApi.register(registerData);
      
      if (response.success && response.data.token) {
        localStorage.setItem('access_token', response.data.token);
        localStorage.setItem('refresh_token', response.data.token);
        
        const newUserData: User = {
          id: parseInt(response.data.user.id),
          name: response.data.user.name,
          email: response.data.user.email,
          phone: userData.phone || '',
          role: response.data.user.role as 'student' | 'teacher' | 'admin',
          avatar_url: response.data.user.avatarUrl || '',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
        setUser(newUserData);
      } else {
        throw new Error('Đăng ký thất bại');
      }
    } catch (error: any) {
      console.error('Register error:', error);
      throw new Error(error.response?.data?.error?.message || error.message || 'Đăng ký thất bại');
    } finally {
      setIsLoading(false);
    }
  };

  const refreshToken = async (): Promise<void> => {
    try {
      const response = await authApi.refreshToken();
      if (response.success && response.data.token) {
        localStorage.setItem('access_token', response.data.token);
        localStorage.setItem('refresh_token', response.data.token);
      }
    } catch (error: any) {
      console.error('Refresh token error:', error);
      // If refresh fails, logout user
      logout();
    }
  };

  const changePassword = async (currentPassword: string, newPassword: string): Promise<void> => {
    try {
      setIsLoading(true);
      const response = await authApi.changePassword({
        currentPassword,
        newPassword,
      });
      
      if (!response.success) {
        throw new Error('Đổi mật khẩu thất bại');
      }
    } catch (error: any) {
      console.error('Change password error:', error);
      throw new Error(error.response?.data?.error?.message || error.message || 'Đổi mật khẩu thất bại');
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async (): Promise<void> => {
    try {
      await authApi.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setUser(null);
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
    }
  };

  const updateUser = (userData: Partial<User>): void => {
    if (user) {
      setUser({ ...user, ...userData });
    }
  };

  const value: AuthContextType = {
    user,
    isLoading,
    login,
    register,
    logout,
    updateUser,
    refreshToken,
    changePassword,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
