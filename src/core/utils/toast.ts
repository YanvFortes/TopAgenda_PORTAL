import toast from "react-hot-toast";

export const toastSuccess = (message: string) =>
  toast.success(message, {
    duration: 3000,
  });

export const toastError = (message: string) =>
  toast.error(message, {
    duration: 4000,
  });

export const toastLoading = (message: string) =>
  toast.loading(message);

export const toastDismiss = () => toast.dismiss();