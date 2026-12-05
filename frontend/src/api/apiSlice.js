import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api',
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth.token || localStorage.getItem('auth_token');
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      headers.set('Accept', 'application/json');
      return headers;
    },
  }),
  tagTypes: ['Product', 'Category', 'Brand', 'Transaction', 'Return', 'LowStock', 'DailyReport', 'Cashier', 'Reparation', 'ReparationInventoryPart', 'Expense', 'MonthlyDetail', 'Guarantee'],
  endpoints: (builder) => ({
    // Auth
    login: builder.mutation({
      query: (credentials) => ({
        url: '/login',
        method: 'POST',
        body: credentials,
      }),
    }),
    forgotPassword: builder.mutation({
      query: (data) => ({
        url: '/forgot-password',
        method: 'POST',
        body: data,
      }),
    }),
    verifyOtp: builder.mutation({
      query: (data) => ({
        url: '/verify-otp',
        method: 'POST',
        body: data,
      }),
    }),
    resetPassword: builder.mutation({
      query: (data) => ({
        url: '/reset-password',
        method: 'POST',
        body: data,
      }),
    }),

    // Cashier Management (Admin)
    getCashiers: builder.query({
      query: () => '/admin/cashiers',
      providesTags: ['Cashier'],
    }),
    createCashier: builder.mutation({
      query: (data) => ({
        url: '/admin/cashiers',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Cashier'],
    }),
    updateCashier: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/admin/cashiers/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['Cashier'],
    }),
    deleteCashier: builder.mutation({
      query: (id) => ({
        url: `/admin/cashiers/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Cashier'],
    }),

    // Admin Profile & Security (OTP Protected)
    requestAdminEmailOtp: builder.mutation({
      query: (data) => ({
        url: '/admin/request-email-otp',
        method: 'POST',
        body: data,
      }),
    }),
    updateAdminEmail: builder.mutation({
      query: (data) => ({
        url: '/admin/update-email',
        method: 'POST',
        body: data,
      }),
    }),
    requestAdminPasswordOtp: builder.mutation({
      query: () => ({
        url: '/admin/request-password-otp',
        method: 'POST',
      }),
    }),
    updateAdminPassword: builder.mutation({
      query: (data) => ({
        url: '/admin/update-password',
        method: 'POST',
        body: data,
      }),
    }),

    // Daily & Monthly Reports
    getDailyReport: builder.query({
      query: (date) => `/reports/daily${date ? `?date=${date}` : ''}`,
      providesTags: ['DailyReport', 'Expense'],
    }),
    getMonthlyReport: builder.query({
      query: (year) => `/reports/monthly${year ? `?year=${year}` : ''}`,
      providesTags: ['DailyReport', 'Transaction', 'Expense'],
    }),
    getMonthlyDetailReport: builder.query({
      query: (month) => `/reports/monthly/detail${month ? `?month=${month}` : ''}`,
      providesTags: ['DailyReport', 'MonthlyDetail', 'Expense', 'Transaction', 'Reparation'],
    }),

    // Expenses / Sorties de caisse (charges)
    getExpenses: builder.query({
      query: (params = {}) => {
        const cleanParams = Object.entries(params).reduce((acc, [key, val]) => {
          if (val !== undefined && val !== null && val !== '') {
            acc[key] = val;
          }
          return acc;
        }, {});
        const queryParams = new URLSearchParams(cleanParams).toString();
        return `/expenses${queryParams ? `?${queryParams}` : ''}`;
      },
      providesTags: ['Expense'],
    }),
    createExpense: builder.mutation({
      query: (data) => ({
        url: '/expenses',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Expense', 'DailyReport', 'MonthlyDetail'],
    }),
    updateExpense: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/expenses/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['Expense', 'DailyReport', 'MonthlyDetail'],
    }),
    deleteExpense: builder.mutation({
      query: (id) => ({
        url: `/expenses/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Expense', 'DailyReport', 'MonthlyDetail'],
    }),

    // Products
    getProducts: builder.query({
      query: (params = {}) => {
        const cleanParams = Object.entries(params).reduce((acc, [key, val]) => {
          if (val !== undefined && val !== null && val !== '') {
            acc[key] = val;
          }
          return acc;
        }, {});
        const queryParams = new URLSearchParams(cleanParams).toString();
        return `/products${queryParams ? `?${queryParams}` : ''}`;
      },
      providesTags: (result) =>
        result && result.data
          ? [
              ...result.data.map(({ id }) => ({ type: 'Product', id })),
              { type: 'Product', id: 'LIST' },
            ]
          : [{ type: 'Product', id: 'LIST' }],
    }),
    getProductById: builder.query({
      query: (id) => `/products/${id}`,
      providesTags: (result, error, id) => [{ type: 'Product', id }],
    }),
    getLowStockAlerts: builder.query({
      query: () => '/products/low-stock',
      providesTags: ['LowStock'],
    }),
    createProduct: builder.mutation({
      query: (formData) => ({
        url: '/products',
        method: 'POST',
        body: formData, // Can be FormData or object
      }),
      invalidatesTags: [{ type: 'Product', id: 'LIST' }, 'LowStock', 'Category', 'DailyReport'],
    }),
    updateProduct: builder.mutation({
      query: ({ id, formData }) => ({
        url: `/products/${id}`,
        method: 'POST', // Use POST with _method=PUT for multipart/form-data in Laravel if image file included
        body: formData,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'Product', id },
        { type: 'Product', id: 'LIST' },
        'LowStock',
        'DailyReport',
      ],
    }),
    deleteProduct: builder.mutation({
      query: (id) => ({
        url: `/products/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'Product', id: 'LIST' }, 'LowStock', 'DailyReport'],
    }),
    restockProduct: builder.mutation({
      query: ({ id, ...restockData }) => ({
        url: `/products/${id}/restock`,
        method: 'POST',
        body: restockData,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'Product', id },
        { type: 'Product', id: 'LIST' },
        'LowStock',
        'DailyReport',
      ],
    }),
    updateProductStock: builder.mutation({
      query: ({ productId, stockId, ...data }) => ({
        url: `/products/${productId}/stocks/${stockId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { productId }) => [
        { type: 'Product', id: productId },
        { type: 'Product', id: 'LIST' },
        'LowStock',
        'DailyReport',
      ],
    }),
    deleteProductStock: builder.mutation({
      query: ({ productId, stockId }) => ({
        url: `/products/${productId}/stocks/${stockId}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, { productId }) => [
        { type: 'Product', id: productId },
        { type: 'Product', id: 'LIST' },
        'LowStock',
        'DailyReport',
      ],
    }),

    // Categories
    getCategories: builder.query({
      query: (params = {}) => {
        const queryParams = new URLSearchParams(params).toString();
        return `/categories${queryParams ? `?${queryParams}` : ''}`;
      },
      providesTags: ['Category'],
    }),
    createCategory: builder.mutation({
      query: (categoryData) => ({
        url: '/categories',
        method: 'POST',
        body: categoryData,
      }),
      invalidatesTags: ['Category'],
    }),
    updateCategory: builder.mutation({
      query: ({ id, ...categoryData }) => ({
        url: `/categories/${id}`,
        method: 'PUT',
        body: categoryData,
      }),
      invalidatesTags: ['Category'],
    }),
    deleteCategory: builder.mutation({
      query: (id) => ({
        url: `/categories/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Category'],
    }),

    // Brands
    getBrands: builder.query({
      query: () => '/brands',
      providesTags: ['Brand'],
    }),
    createBrand: builder.mutation({
      query: (brandData) => ({
        url: '/brands',
        method: 'POST',
        body: brandData,
      }),
      invalidatesTags: ['Brand', { type: 'Product', id: 'LIST' }],
    }),
    updateBrand: builder.mutation({
      query: ({ id, ...brandData }) => ({
        url: `/brands/${id}`,
        method: 'PUT',
        body: brandData,
      }),
      invalidatesTags: ['Brand', { type: 'Product', id: 'LIST' }],
    }),
    deleteBrand: builder.mutation({
      query: (id) => ({
        url: `/brands/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Brand', { type: 'Product', id: 'LIST' }],
    }),

    // Images
    addProductImage: builder.mutation({
      query: ({ productId, ...imageData }) => ({
        url: `/products/${productId}/images`,
        method: 'POST',
        body: imageData,
      }),
      invalidatesTags: (result, error, { productId }) => [{ type: 'Product', id: productId }],
    }),
    deleteProductImage: builder.mutation({
      query: ({ imageId }) => ({
        url: `/images/${imageId}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'Product', id: 'LIST' }],
    }),

    // Transactions
    getTransactions: builder.query({
      query: (params = {}) => {
        const queryParams = new URLSearchParams(params).toString();
        return `/transactions${queryParams ? `?${queryParams}` : ''}`;
      },
      providesTags: ['Transaction'],
    }),
    createTransaction: builder.mutation({
      query: (transactionData) => ({
        url: '/transactions',
        method: 'POST',
        body: transactionData,
      }),
      invalidatesTags: ['Transaction', { type: 'Product', id: 'LIST' }, 'LowStock', 'DailyReport'],
    }),

    // Scanner / POS
    getScannerProduct: builder.query({
      query: (barcode) => `/scanner/products/${barcode}`,
    }),
    processScannerSale: builder.mutation({
      query: (saleData) => ({
        url: '/scanner/sales',
        method: 'POST',
        body: saleData,
      }),
      invalidatesTags: ['Transaction', { type: 'Product', id: 'LIST' }, 'LowStock', 'DailyReport'],
    }),

    // Product Returns
    getReturns: builder.query({
      query: (params = {}) => {
        const queryParams = new URLSearchParams(params).toString();
        return `/returns${queryParams ? `?${queryParams}` : ''}`;
      },
      providesTags: ['Return'],
    }),
    lookupReturnTransaction: builder.query({
      query: (id) => `/returns/lookup/${id}`,
    }),
    createReturn: builder.mutation({
      query: (returnData) => ({
        url: '/returns',
        method: 'POST',
        body: returnData,
      }),
      invalidatesTags: ['Return', 'Transaction', { type: 'Product', id: 'LIST' }, 'LowStock', 'DailyReport'],
    }),

    // Reparations
    getReparations: builder.query({
      query: (params = {}) => {
        const cleanParams = Object.fromEntries(
          Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== '')
        );
        const queryParams = new URLSearchParams(cleanParams).toString();
        return `/reparations${queryParams ? `?${queryParams}` : ''}`;
      },
      providesTags: ['Reparation'],
    }),
    getReparationById: builder.query({
      query: (id) => `/reparations/${id}`,
      providesTags: (result, error, id) => [{ type: 'Reparation', id }],
    }),
    getReparationStats: builder.query({
      query: () => '/reparations/stats',
      providesTags: ['Reparation'],
    }),
    createReparation: builder.mutation({
      query: (data) => ({
        url: '/reparations',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Reparation', 'ReparationInventoryPart', 'DailyReport', { type: 'Product', id: 'LIST' }],
    }),
    updateReparation: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/reparations/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['Reparation', 'ReparationInventoryPart', 'DailyReport', { type: 'Product', id: 'LIST' }],
    }),
    updateReparationStatus: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/reparations/${id}/status`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['Reparation', 'ReparationInventoryPart', 'DailyReport'],
    }),
    deleteReparation: builder.mutation({
      query: (id) => ({
        url: `/reparations/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Reparation', 'ReparationInventoryPart', 'DailyReport'],
    }),

    // Workshop Spare Parts Inventory
    getReparationInventoryParts: builder.query({
      query: (params = {}) => {
        const cleanParams = Object.fromEntries(
          Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== '')
        );
        const queryParams = new URLSearchParams(cleanParams).toString();
        return `/reparation-inventory-parts${queryParams ? `?${queryParams}` : ''}`;
      },
      providesTags: ['ReparationInventoryPart'],
    }),
    createReparationInventoryPart: builder.mutation({
      query: (data) => ({
        url: '/reparation-inventory-parts',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['ReparationInventoryPart', 'Reparation'],
    }),
    updateReparationInventoryPart: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/reparation-inventory-parts/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['ReparationInventoryPart', 'Reparation'],
    }),
    adjustReparationInventoryPartStock: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/reparation-inventory-parts/${id}/adjust-stock`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['ReparationInventoryPart', 'Reparation'],
    }),
    deleteReparationInventoryPart: builder.mutation({
      query: (id) => ({
        url: `/reparation-inventory-parts/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['ReparationInventoryPart', 'Reparation'],
    }),

    // Guarantees
    getGuarantees: builder.query({
      query: (params = {}) => ({
        url: '/guarantees',
        params,
      }),
      providesTags: ['Guarantee'],
    }),
    createGuarantee: builder.mutation({
      query: (data) => ({
        url: '/guarantees',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Guarantee'],
    }),
    deleteGuarantee: builder.mutation({
      query: (id) => ({
        url: `/guarantees/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Guarantee'],
    }),
  }),
});

export const {
  useLoginMutation,
  useForgotPasswordMutation,
  useVerifyOtpMutation,
  useResetPasswordMutation,
  useGetCashiersQuery,
  useCreateCashierMutation,
  useUpdateCashierMutation,
  useDeleteCashierMutation,
  useRequestAdminEmailOtpMutation,
  useUpdateAdminEmailMutation,
  useRequestAdminPasswordOtpMutation,
  useUpdateAdminPasswordMutation,
  useGetDailyReportQuery,
  useGetMonthlyReportQuery,
  useGetMonthlyDetailReportQuery,
  // Expenses hooks
  useGetExpensesQuery,
  useCreateExpenseMutation,
  useUpdateExpenseMutation,
  useDeleteExpenseMutation,
  useGetProductsQuery,
  useLazyGetProductsQuery,
  useGetProductByIdQuery,
  useGetLowStockAlertsQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
  useRestockProductMutation,
  useUpdateProductStockMutation,
  useDeleteProductStockMutation,
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
  useGetBrandsQuery,
  useCreateBrandMutation,
  useUpdateBrandMutation,
  useDeleteBrandMutation,
  useAddProductImageMutation,
  useDeleteProductImageMutation,
  useGetTransactionsQuery,
  useCreateTransactionMutation,
  useLazyGetScannerProductQuery,
  useProcessScannerSaleMutation,
  useGetReturnsQuery,
  useLazyGetReturnsQuery,
  useLazyLookupReturnTransactionQuery,
  useCreateReturnMutation,
  // Reparations hooks
  useGetReparationsQuery,
  useGetReparationByIdQuery,
  useGetReparationStatsQuery,
  useCreateReparationMutation,
  useUpdateReparationMutation,
  useUpdateReparationStatusMutation,
  useDeleteReparationMutation,
  // Workshop Spare Parts hooks
  useGetReparationInventoryPartsQuery,
  useLazyGetReparationInventoryPartsQuery,
  useCreateReparationInventoryPartMutation,
  useUpdateReparationInventoryPartMutation,
  useAdjustReparationInventoryPartStockMutation,
  useDeleteReparationInventoryPartMutation,
  // Guarantees hooks
  useGetGuaranteesQuery,
  useCreateGuaranteeMutation,
  useDeleteGuaranteeMutation,
} = apiSlice;
