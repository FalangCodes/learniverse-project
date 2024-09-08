export const getErrorMessage = (errorCode) => {
    switch (errorCode) {
        case 'auth/invalid-credential':
        return 'Invalid email or password!';
      case 'auth/user-not-found':
        return 'No user found with this email address!';
      case 'auth/user-disabled':
        return 'This user has been disabled!';
      case 'auth/network-request-failed':
        return 'Network error. Please check your internet connection!';
      case 'auth/weak-password':
        return 'Password should be at least 6 characters!';
        case 'auth/email-already-in-use':
          
      default:
        return 'Unknown error occured!'; 
    }
  };
  