export { hasCompletedOnboarding, setOnboardingCompleted } from './storage';
export { auth, app, isFirebaseConfigured } from './firebase';
export {
  getLocalSessionUser,
  registerWithEmail,
  loginWithEmail,
  logoutUser,
  resetPassword,
  resendVerificationEmail,
  refreshCurrentUser,
  updateUserDisplayName,
  deleteUserAccount,
  getAuthErrorMessage,
} from './auth';
export {
  loadProgress,
  saveProgress,
  toggleLessonCompleted,
  recordQuizAttempt,
  TOTAL_LESSONS,
  type LearningProgress,
  type QuizAttempt,
} from './progress';
export {
  loadScanHistory,
  saveScanToHistory,
  deleteScanHistoryEntry,
  clearScanHistory,
  type ScanHistoryEntry,
} from './scanHistory';
export { generateAndSharePdfReport, type PdfReportInput } from './pdfReport';
export {
  loadLibrary,
  addLibraryItem,
  deleteLibraryItem,
  type LibraryCategory,
  type LibraryItem,
} from './library';
export {
  DEFAULT_PREFS,
  loadNotificationPrefs,
  saveNotificationPrefs,
  syncAwarenessNotifications,
  sendTestTipNotification,
  type NotificationPrefs,
} from './notifications';
