export { hasCompletedOnboarding, setOnboardingCompleted } from './storage';
export { auth, app, isFirebaseConfigured } from './firebase';
export {
  registerWithEmail,
  loginWithEmail,
  logoutUser,
  resetPassword,
  resendVerificationEmail,
  refreshCurrentUser,
  getAuthErrorMessage,
} from './auth';
