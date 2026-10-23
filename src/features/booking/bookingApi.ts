import { api } from "../../app/api";

export const userApi = api.injectEndpoints({
  endpoints: (builder) => ({
    createBooking: builder.mutation({
      query: (data) => ({
        url: "/booking",
        method: "POST",
        body: data,
      }),
    }),
    createVendorBooking: builder.mutation({
      query: (data) => ({
        url: "/booking/vendor-create",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Booking", "DashboardStats", "Availabilities"],
    }),
    createBookingPayment: builder.mutation({
      query: (data) => ({
        url: "/booking/initialize-payment",
        method: "POST",
        body: data,
      }),
    }),
    outstandingPayment: builder.mutation({
      query: ({ bookingId, clientId, vendorId, dto }) => ({
        url: `/booking/${bookingId}/pay-outstanding/${clientId}/${vendorId}`,
        method: "POST",
        body: dto,
      }),
      invalidatesTags: ["Booking", "DashboardStats"],
    }),
    getDashboardStarts: builder.query({
      query: (vendorId) => ({
        url: `/booking/dashboard-stats/${vendorId}`,
        method: "GET",
      }),
      providesTags: () => [{ type: "DashboardStats" }],
    }),
    getUpcomingBookings: builder.query({
      query: () => ({
        url: "/booking/upcoming",
        method: "GET",
      }),
      providesTags: ["Booking"],
    }),
    getServicesCounts: builder.query({
      query: () => ({
        url: "/booking/services-count",
        method: "GET",
      }),
    }),
    getBookings: builder.query({
      query: (data) => ({
        url: `/booking?page=${data.page}&limit=${data.limit}&search=${data.search ?? ""}&dateFilter=${data.dateFilter ?? ""}&status=${data.status ?? ""}&date=${data.date ?? ""}`,
        method: "GET",
      }),
      providesTags: () => [{ type: "Booking" }],
    }),

    getClientsBookings: builder.query({
      query: (data) => ({
        url: `/booking/clients?email=${data.email}&page=${data.page}&limit=${data.limit}&search=${data.search ?? ""}&dateFilter=${data.dateFilter ?? ""}&status=${data.status ?? ""}&date=${data.date ?? ""}`,
        method: "GET",
      }),
      providesTags: ["Booking"],
    }),

    getClientsVendorStats: builder.query({
      query: () => ({
        url: "/booking/clients/stats",
        method: "GET",
      }),
      providesTags: ["Booking"],
    }),
    getClientsBookingStats: builder.query({
      query: () => ({
        url: "/booking/clients/booking-stats",
        method: "GET",
      }),
      providesTags: ["Booking"],
    }),
    getVendorUpcomingBookings: builder.query({
      query: () => ({
        url: "/booking/upcoming-bookings",
        method: "GET",
      }),
      providesTags: ["Booking"],
    }),
    getClientUpcomingBookings: builder.query({
      query: () => ({
        url: "/booking/client/upcoming-bookings",
        method: "GET",
      }),
    }),
    cancelBooking: builder.mutation({
      query: ({
        bookingId,
        reason,
      }: {
        bookingId: string;
        reason?: string;
      }) => ({
        url: `/booking/${bookingId}/cancel`,
        method: "POST",
        body: { reason },
      }),
      invalidatesTags: ["Booking", "DashboardStats"],
    }),
    requestReschedule: builder.mutation({
      query: ({
        bookingId,
        proposedDate,
        reason,
      }: {
        bookingId: string;
        proposedDate: string;
        reason?: string;
      }) => ({
        url: `/booking/${bookingId}/reschedule`,
        method: "POST",
        body: { proposedDate, reason },
      }),
      invalidatesTags: ["Booking", "DashboardStats"],
    }),
    acceptReschedule: builder.mutation({
      query: ({
        bookingId,
        reason,
      }: {
        bookingId: string;
        reason?: string;
      }) => ({
        url: `/booking/${bookingId}/reschedule/accept`,
        method: "POST",
        body: { reason },
      }),
      invalidatesTags: ["Booking", "DashboardStats"],
    }),
    rejectReschedule: builder.mutation({
      query: ({
        bookingId,
        reason,
      }: {
        bookingId: string;
        reason?: string;
      }) => ({
        url: `/booking/${bookingId}/reschedule/reject`,
        method: "POST",
        body: { reason },
      }),
      invalidatesTags: ["Booking", "DashboardStats"],
    }),
    counterProposeReschedule: builder.mutation({
      query: ({
        bookingId,
        proposedDate,
        reason,
      }: {
        bookingId: string;
        proposedDate: string;
        reason?: string;
      }) => ({
        url: `/booking/${bookingId}/reschedule/counter`,
        method: "POST",
        body: { proposedDate, reason },
      }),
      invalidatesTags: ["Booking"],
    }),
    getRescheduleHistory: builder.query({
      query: (bookingId: string) => ({
        url: `/booking/${bookingId}/reschedule-history`,
        method: "GET",
      }),
    }),
    markBookingAsCompleted: builder.mutation({
      query: (bookingId: string) => ({
        url: `/booking/${bookingId}/mark-as-completed`,
        method: "PATCH",
      }),
      invalidatesTags: ["Booking", "DashboardStats"],
    }),
    getStatusFilterCount: builder.query({
      query: () => ({
        url: `/booking/status/filter`,
        method: "GET",
      }),
      providesTags: ["Booking"],
    }),
    getBusinessInsight: builder.query({
      query: () => ({
        url: `/booking/insights`,
        method: "GET",
      }),
    }),
    getClientBookingStat: builder.query({
      query: (data) => ({
        url: `/booking/client/${data?.vendorId}/${data?.clientEmail}/booking-stats`,
        method: "GET",
      }),
    }),
    getBusinessCategories: builder.query({
      query: () => ({
        url: `/booking/business-categories`,
        method: "GET",
      }),
    }),
  }),
});

export const {
  useGetStatusFilterCountQuery,
  useGetBusinessInsightQuery,
  useCreateBookingMutation,
  useOutstandingPaymentMutation,
  useCreateVendorBookingMutation,
  useCreateBookingPaymentMutation,
  useGetDashboardStartsQuery,
  useGetUpcomingBookingsQuery,
  useGetServicesCountsQuery,
  useGetBookingsQuery,
  useGetClientsBookingsQuery,
  useLazyGetClientsBookingsQuery,
  useGetClientsVendorStatsQuery,
  useGetClientsBookingStatsQuery,
  useGetVendorUpcomingBookingsQuery,
  useCancelBookingMutation,
  useMarkBookingAsCompletedMutation,
  useRequestRescheduleMutation,
  useAcceptRescheduleMutation,
  useRejectRescheduleMutation,
  useCounterProposeRescheduleMutation,
  useGetRescheduleHistoryQuery,
  useGetClientUpcomingBookingsQuery,
  useGetClientBookingStatQuery,
  useLazyGetClientBookingStatQuery,
  useGetBusinessCategoriesQuery,
} = userApi;
