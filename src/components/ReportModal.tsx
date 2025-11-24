import React, { useState } from 'react';
import { Card } from './hearth/Card';
import { Button } from './hearth/Button';
import { AlertTriangle, X } from 'lucide-react';
import { submitReport, REPORT_REASONS, type ReportReason } from '../utils/safetyUtils';
import { toast } from 'sonner@2.0.3';

interface ReportModalProps {
  reportedUserId: string;
  reportedUserName: string;
  reportedByUserId: string;
  onClose: () => void;
  onReportSubmitted?: () => void;
}

export function ReportModal({
  reportedUserId,
  reportedUserName,
  reportedByUserId,
  onClose,
  onReportSubmitted
}: ReportModalProps) {
  const [selectedReason, setSelectedReason] = useState<ReportReason | ''>('');
  const [details, setDetails] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!selectedReason) {
      toast.error('Please select a reason');
      return;
    }

    setIsSubmitting(true);

    try {
      submitReport(
        reportedUserId,
        reportedByUserId,
        selectedReason,
        details || undefined
      );

      toast.success('Report submitted successfully');
      onReportSubmitted?.();
      onClose();
    } catch (error) {
      console.error('Error submitting report:', error);
      toast.error('Failed to submit report');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-6">
      <Card className="max-w-sm w-full max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-full bg-red-100 flex items-center justify-center">
              <AlertTriangle className="size-5 text-red-600" />
            </div>
            <h3>Report User</h3>
          </div>
          <button
            onClick={onClose}
            className="text-[var(--text-secondary)] hover:text-[var(--primary-terracotta)]"
          >
            <X size={20} />
          </button>
        </div>

        <p className="text-[var(--text-secondary)] mb-4">
          You're reporting <span className="text-[#4A4A4A]">{reportedUserName}</span>. 
          Please tell us what's wrong so we can take appropriate action.
        </p>

        <div className="flex-1 overflow-y-auto -mx-6 px-6">
          {/* Reason Selection */}
          <div className="mb-4">
            <p className="mb-3 text-[#4A4A4A]">
              Reason for report <span className="text-red-500">*</span>
            </p>
            <div className="space-y-2">
              {REPORT_REASONS.map((reason) => (
                <button
                  key={reason}
                  onClick={() => setSelectedReason(reason)}
                  className={`w-full text-left px-4 py-3 rounded-2xl border-2 transition-all ${
                    selectedReason === reason
                      ? 'border-[#D96F4E] bg-[#D96F4E]/5'
                      : 'border-[var(--border)] hover:border-[#D96F4E]/30'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[#4A4A4A]">{reason}</span>
                    {selectedReason === reason && (
                      <div className="size-5 rounded-full bg-[#D96F4E] flex items-center justify-center">
                        <svg
                          className="size-3 text-white"
                          fill="none"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Additional Details */}
          <div className="mb-4">
            <p className="mb-2 text-[#4A4A4A]">
              Additional details (optional)
            </p>
            <textarea
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Provide any additional context that might help us understand the issue..."
              className="w-full px-4 py-3 border-2 border-[var(--border)] rounded-2xl resize-none focus:outline-none focus:border-[#D96F4E] text-[#4A4A4A] placeholder:text-[#BFBFBF]"
              rows={4}
              maxLength={500}
            />
            <p className="text-xs text-[var(--text-secondary)] mt-1">
              {details.length}/500 characters
            </p>
          </div>

          {/* Info Box */}
          <div className="bg-[#FFF9F7] p-4 rounded-2xl mb-4">
            <p className="text-caption text-[#4A4A4A]">
              Reports are reviewed by our safety team. We take all reports seriously and will 
              investigate appropriately. Your report is confidential.
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-6 pt-4 border-t border-[var(--border)]">
          <Button
            variant="secondary"
            className="flex-1"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            className="flex-1"
            onClick={handleSubmit}
            disabled={isSubmitting || !selectedReason}
          >
            {isSubmitting ? 'Submitting...' : 'Submit Report'}
          </Button>
        </div>
      </Card>
    </div>
  );
}
