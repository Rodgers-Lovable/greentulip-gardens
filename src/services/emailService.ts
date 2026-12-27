// Form submissions go to /api/send-enquiry, which sends the email through
// Resend on the server. No email credentials live in the browser.

export interface BookingEnquiryData {
  fullName: string;
  phone: string;
  email: string;
  eventType: string;
  preferredDate: string;
  alternativeDate: string;
  checkInDate?: string;
  checkOutDate?: string;
  guests: string;
  budget: string;
  message: string;
  termsAccepted: boolean;
  // Only sent when the box was shown.
  marketingOptOut?: boolean;
  website?: string;
  turnstileToken: string;
}

type EnquiryPayload = { type: "booking" } & BookingEnquiryData;

export type SendResult = "sent" | "rate_limited" | "verification_failed" | "failed";

const sendEnquiry = async (payload: EnquiryPayload): Promise<SendResult> => {
  try {
    const response = await fetch("/api/send-enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (response.status === 429) return "rate_limited";

    if (!response.ok) {
      const error = await response.json().catch(() => null);
      console.error(`Failed to send ${payload.type} enquiry:`, error ?? response.status);
      return error?.code === "verification_failed" ? "verification_failed" : "failed";
    }

    return "sent";
  } catch (error) {
    console.error(`Failed to send ${payload.type} enquiry:`, error);
    return "failed";
  }
};

export const sendBookingEnquiry = (data: BookingEnquiryData) =>
  sendEnquiry({ type: "booking", ...data });
