/* eslint-disable @typescript-eslint/no-explicit-any */
import { useForm } from "react-hook-form";
import Input from "../ui/Input";
import { useCreateBookingPaymentMutation } from "../../features/booking/bookingApi";
import toast from "react-hot-toast";
import { X } from "lucide-react";
import { useState } from "react";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  address: string;
  amount?: number;
};

export function BookingFormModal({
  slot,
  dayOfWeek,
  vendorId,
  serviceId,
  open,
  onClose,
  serviceAmount,
}: any) {
  const [createBookingPayment, { isLoading }] =
    useCreateBookingPaymentMutation();

  const [payingAmount, setPayingAmount] = useState<boolean>(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>();

  if (!open) return null;

  const onSubmit = async (data: FormValues) => {
    try {
      const payload = {
        vendorId,
        serviceId,
        dayOfWeek,
        clientName: data.name,
        clientEmail: data.email,
        phone: data.phone,
        clientAddress: data.address,
        startTime: slot.startTime,
        endTime: slot.endTime,
        amount: data.amount ? data.amount : serviceAmount,
      };

      const res = await createBookingPayment(payload).unwrap();

      if (res.status === 201) {
        window.open(res.data.authorizationUrl, "_self");
      }
    } catch (error: any) {
      toast.error(error?.data?.message || error.message);
    }
  };

  const start = new Date(slot.startTime).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const end = new Date(slot.endTime).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />

      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold text-[#111827] md:text-2xl">
              Complete Booking
            </h3>

            <button
              type="button"
              onClick={onClose}
              className="text-gray-500 hover:text-black"
            >
              <X className="" />
            </button>
          </div>

          {/* Slot Info */}
          <div className="bg-[#f5eeff] p-3 rounded mb-4 text-md">
            Selected time:{" "}
            <strong>
              {start} - {end}
            </strong>
          </div>

          {/* Form */}
          <form>
            <Input
              type="text"
              label="Name"
              placeholder="Your Name"
              className="border p-3 rounded w-full mb-1 border border-[#d9c7ff] outline-none transition focus:border-[#7c3aed]"
              {...register("name", { required: "Name is required" })}
            />
            {errors.name && (
              <p className="text-red-500 text-sm mb-3">{errors.name.message}</p>
            )}

            {/* Email */}
            <Input
              type="email"
              label="Email"
              placeholder="Email Address"
              className="border p-3 rounded w-full mb-1"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Invalid email address",
                },
              })}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mb-3">
                {errors.email.message}
              </p>
            )}

            {/* Phone */}
            <Input
              type="tel"
              label="Phone Number"
              placeholder="Enter phone number"
              className="border p-3 rounded w-full mb-1"
              {...register("phone", { required: "Phone number is required" })}
            />
            {errors.phone && (
              <p className="text-red-500 text-sm mb-3">
                {errors.phone.message}
              </p>
            )}

            <div className="flex items-center mb-3">
              <input
                type="checkbox"
                onChange={(e) => setPayingAmount(e.target.checked)}
              />
              <span className="ml-2 text-xs text-gray-500">
                Make part payment (atleast 50%) to secure your slot
              </span>
            </div>

            {payingAmount && (
              <Input
                type="number"
                label="Amount"
                placeholder={serviceAmount.toString().toLocaleString().concat(" NGN").concat(" (Full payment)")}
                className="border p-3 rounded w-full mb-1"
                {...register("amount")}
              />
            )}
            {errors.amount && (
              <p className="text-red-500 text-sm mb-3">
                {errors.amount.message}
              </p>
            )}

            <Input
              type="text"
              label="Service Address"
              placeholder="Enter the address where the service is needed"
              className="border p-3 rounded w-full mb-1"
              {...register("address", {
                required: "Service address is required",
              })}
            />
            {errors.address && (
              <p className="text-red-500 text-sm mb-3">
                {errors.address.message}
              </p>
            )}

            <button
              type="button"
              onClick={handleSubmit(onSubmit)}
              disabled={isLoading}
              className="mt-10 flex h-10 w-full items-center justify-center rounded-2xl bg-gradient-to-r from-[#7c3aed] to-[#9333ea] font-semibold text-white shadow-lg transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {isLoading ? "Redirecting to payment..." : "Confirm Booking"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
