

import { useState, useMemo } from 'react';
import { useGetUsersQuery, useDeleteUserMutation } from '../api/users.api';
import { toast } from 'react-hot-toast';

interface UseUsersOptions {
  role?: string;
  search?: string;
  page?: number;
  limit?: number;
  [key: string]: unknown; 
}

interface UseUsersReturn {
  users: Array<{
    id: number;
    name: string;
    email: string;
    role: string;
    status: string;
    createdAt: string;
  }>;
  isLoading: boolean;
  error: unknown;
  pagination: {
    total: number;
    page: number;
    totalPages: number;
  };
  filters: UseUsersOptions;
  setFilters: (filters: UseUsersOptions) => void;
  deleteUser: (email: string) => Promise<void>;
  refetch: () => void;
}

export const useUsers = (initialFilters?: UseUsersOptions): UseUsersReturn => {
  const [filters, setFilters] = useState<UseUsersOptions>(initialFilters || {});

  const { data, isLoading, error, refetch } = useGetUsersQuery(filters);
  const [deleteUserMutation] = useDeleteUserMutation();

  const users = useMemo(() => {
    if (!data?.data?.users) return [];
    
    return data.data.users.map((user) => ({
      id: user.id,
      name: user.full_name,
      email: user.email,
      role: user.role?.name || 'Unknown',
      status: user.is_active ? 'Active' : 'Inactive',
      createdAt: user.created_at,
    }));
  }, [data]);

  const pagination = useMemo(() => ({
    total: data?.data?.totalCount || 0,
    page: data?.data?.page || 1,
    totalPages: data?.data?.totalPages || 1,
  }), [data]);

  const deleteUser = async (email: string) => {
    try {
      await deleteUserMutation({ email }).unwrap();
      toast.success('User deleted successfully');
      refetch();
    } catch {
      toast.error('Failed to delete user');
    }
  };

  return {
    users,
    isLoading,
    error,
    pagination,
    filters,
    setFilters,
    deleteUser,
    refetch,
  };
};