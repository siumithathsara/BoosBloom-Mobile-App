export const authErrorMessage = (code?: string) => {
    switch (code) {
        case "auth/invalid-credential":
        case "auth/wrong-password":
        case "auth/user-not-found":
            return "Email or password is incorrect."
        case "auth/email-already-in-use":
            return "This email is already registered."
        case "auth/weak-password":
            return "Password must be at least 6 characters."
        case "auth/invalid-email":
            return "Enter a valid email address."
        case "auth/network-request-failed":
            return "No internet connection."
        case "auth/too-many-requests":
            return "Too many attempts. Try again later."
        default:
            return "Something went wrong. Please try again."
    }
}