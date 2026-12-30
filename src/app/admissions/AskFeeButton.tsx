"use client";

// "Ask Fee" in the course table: opens the site's enquiry popup with that row's course already chosen.
// The popup and its form are the frozen EnquiryModal / AhsEnquiryForm, unchanged. EnquiryButton cannot be used
// here because it has no way to pass a course.
import { useEnquiryModal } from "@/components/lead/EnquiryModal";

type Props = { course: string; programmeId?: string; fallbackHref: string; className: string };

export default function AskFeeButton({ course, programmeId, fallbackHref, className }: Props) {
  const modal = useEnquiryModal();
  if (!modal) {
    return (
      <a href={fallbackHref} target="_blank" rel="noopener noreferrer" className={className}>
        Ask Fee
      </a>
    );
  }
  return (
    <button
      type="button"
      aria-label={`Ask fee for ${course}`}
      className={className}
      onClick={() => modal.openEnquiry("admissions-ask-fee", { programmeId })}
    >
      Ask Fee
    </button>
  );
}
