import { useMutation, useQueryClient } from '@tanstack/react-query';
import { login } from '../api/userServices';
import { useAuthStore } from '../stores/useAuthStore';
import { type LoginData, type LoginResponse } from '../utils/types';
import { AxiosError } from 'axios';

export const useLogin = () => {
  const queryClient = useQueryClient();
  const authLoginAction = useAuthStore((state) => state.login);

  const {mutate, isPending, error} = useMutation<LoginResponse, AxiosError, LoginData>({
    mutationFn: login,
    onSuccess: (data) => {
      // 1. Extract the minimal user data from the login response
      const authUser = {
        user_profile_id: data.user_profile_id,
        first_name: data.first_name,
        last_name: data.last_name,
      };
      
      // 2. Save this user and tokens to your global store
      authLoginAction(authUser, data.access, data.refresh);
      
      // 3. Invalidate all queries to force refetch with new auth state
      queryClient.invalidateQueries(); 
    },
    onError: (error) => {
      console.error('Login failed:', error.response?.data);
    },
  });
  return { 
    login: mutate, // <-- Rename 'mutate' to 'login'
    isLoggingIn: isPending, 
    loginError: error 
  };
};
