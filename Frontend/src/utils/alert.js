import Swal from "sweetalert2";

export const showAlert = {
    success: (text = "Saved successfully!") => {
        return Swal.fire({
            icon: "success",
            title: "Success!",
            text,
            timer: 1500,
            showConfirmButton: false
        });
    },
    error: (text = "Something went wrong.") => {
        return Swal.fire({
            icon: "error",
            title: "Error",
            text
        });
    },
    confirmDelete: async (title = "Are you sure?", text = "You won't be able to revert this!") => {
        return await Swal.fire({
            title,
            text,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#dc3545",
            cancelButtonColor: "#6c757d",
            confirmButtonText: "Yes, delete it!"
        });
    }
};