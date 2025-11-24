// Safety and security utilities for Hearth
// Manages blocked users, reports, and safety features

export interface BlockedUser {
  userId: string;
  blockedAt: string;
  reason?: string;
}

export interface Report {
  id: string;
  reportedUserId: string;
  reportedByUserId: string;
  reason: string;
  details?: string;
  timestamp: string;
  status: 'pending' | 'reviewed' | 'resolved';
}

// LocalStorage keys
const BLOCKED_USERS_KEY = 'hearth_blocked_users';
const REPORTS_KEY = 'hearth_reports';

// Get blocked users
export function getBlockedUsers(): BlockedUser[] {
  try {
    const data = localStorage.getItem(BLOCKED_USERS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting blocked users:', error);
    return [];
  }
}

// Block a user
export function blockUser(userId: string, reason?: string): void {
  try {
    const blockedUsers = getBlockedUsers();
    
    // Check if already blocked
    if (blockedUsers.some(b => b.userId === userId)) {
      return;
    }
    
    const newBlock: BlockedUser = {
      userId,
      blockedAt: new Date().toISOString(),
      reason
    };
    
    blockedUsers.push(newBlock);
    localStorage.setItem(BLOCKED_USERS_KEY, JSON.stringify(blockedUsers));
  } catch (error) {
    console.error('Error blocking user:', error);
    throw error;
  }
}

// Unblock a user
export function unblockUser(userId: string): void {
  try {
    const blockedUsers = getBlockedUsers();
    const filtered = blockedUsers.filter(b => b.userId !== userId);
    localStorage.setItem(BLOCKED_USERS_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error unblocking user:', error);
    throw error;
  }
}

// Check if a user is blocked
export function isUserBlocked(userId: string): boolean {
  const blockedUsers = getBlockedUsers();
  return blockedUsers.some(b => b.userId === userId);
}

// Get all reports
export function getReports(): Report[] {
  try {
    const data = localStorage.getItem(REPORTS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting reports:', error);
    return [];
  }
}

// Submit a report
export function submitReport(
  reportedUserId: string,
  reportedByUserId: string,
  reason: string,
  details?: string
): Report {
  try {
    const reports = getReports();
    
    const newReport: Report = {
      id: `report-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      reportedUserId,
      reportedByUserId,
      reason,
      details,
      timestamp: new Date().toISOString(),
      status: 'pending'
    };
    
    reports.push(newReport);
    localStorage.setItem(REPORTS_KEY, JSON.stringify(reports));
    
    return newReport;
  } catch (error) {
    console.error('Error submitting report:', error);
    throw error;
  }
}

// Report reasons
export const REPORT_REASONS = [
  'Inappropriate content',
  'Fake profile or impersonation',
  'Harassment or bullying',
  'Spam or scam',
  'Offensive behavior',
  'Safety concern',
  'Other'
] as const;

export type ReportReason = typeof REPORT_REASONS[number];
