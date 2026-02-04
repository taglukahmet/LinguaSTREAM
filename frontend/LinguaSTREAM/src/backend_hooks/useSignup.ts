import { useMutation, useQueryClient} from '@tanstack/react-query';
import { signup } from '../api/userServices';
import { type LoginResponse, type SignupData} from '../utils/types';
import { AxiosError } from 'axios';
import { useAuthStore } from '../stores/useAuthStore';

export const useSignup = () => {
  const queryClient = useQueryClient();
  const authLoginAction = useAuthStore((state) => state.login);

  const {mutate, isPending, error} = useMutation<LoginResponse, AxiosError, SignupData>({
    mutationFn: signup,
    onSuccess: (data) => {
      const authUser = {
        user_profile_id: data.user_profile_id,
        first_name: data.first_name,
        last_name: data.last_name
      };
      // 1. Extract the minimal user data from the login response
      authLoginAction(authUser, data.access, data.refresh);
      queryClient.invalidateQueries(); 
    },
    onError: (error) => {
      console.error('Signup failed:', error.response?.data);
    },
  });
  return { 
    signup: mutate, // <-- Rename 'mutate' to 'login'
    isSigningUp: isPending, 
    signupError: error 
  };
};