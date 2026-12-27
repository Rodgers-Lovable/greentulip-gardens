"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { addDays, format, parseISO } from "date-fns";

import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import {
  sendBookingEnquiry,
  type BookingEnquiryData,
} from "@/services/emailService";
import { TurnstileWidget } from "@/components/TurnstileWidget";
import { umami } from "@/config/umami";
import { eventTypes, type EventType } from "@/lib/event-types";
import { OFFERS_OPT_OUT_HELP, OFFERS_OPT_OUT_LABEL } from "@/lib/marketing";

const budgetRanges = [
  "Below KSh 10,000",
  "KSh 10,000 - 20,000",
  "KSh 20,000 - 30,000",
  "KSh 30,000 - 50,000",
  "Above KSh 50,000",
];

const toInputDate = (date: Date) => format(date, "yyyy-MM-dd");
const subscribeNever = () => () => {};
const getToday = () => toInputDate(new Date());
const getServerToday = () => "";
const dayAfter = (value: string) => toInputDate(addDays(parseISO(value), 1));
const checkboxClass =
  "mt-0.5 size-4 shrink-0 accent-forest ring-offset-background focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

export function BookingForm({
  initialEventType = "",
  offersEnabled = false,
}: {
  initialEventType?: EventType | "";
  offersEnabled?: boolean;
}) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  // Tokens work once, so the widget is remounted after each attempt.
  const [attempt, setAttempt] = useState(0);
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    eventType: initialEventType as string,
    preferredDate: "",
    alternativeDate: "",
    checkInDate: "",
    checkOutDate: "",
    guests: "",
    budget: "",
    message: "",
    marketingOptOut: false,
    termsAccepted: false,
  });

  // Set after mount so the pre-rendered page doesn't carry the build date.
  const today = useSyncExternalStore(subscribeNever, getToday, getServerToday);

  useEffect(() => {
    // Track page view for booking page
    umami.trackEvent("booking-page-view");
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!turnstileToken) {
      toast({
        title: "Spam Check Not Finished",
        description:
          "Please wait for the check above the button to finish. If it won't load, call or WhatsApp us.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    // Track form submission attempt
    umami.trackBookingSubmission(
      formData.eventType,
      parseInt(formData.guests) || 0,
      formData.budget,
    );

    try {
      // Send email via the Resend API route
      const emailData: BookingEnquiryData = {
        fullName: formData.fullName,
        phone: formData.phone,
        email: formData.email,
        eventType: formData.eventType,
        preferredDate: formData.preferredDate,
        alternativeDate: formData.alternativeDate,
        checkInDate: formData.checkInDate,
        checkOutDate: formData.checkOutDate,
        guests: formData.guests,
        budget: formData.budget,
        message: formData.message,
        termsAccepted: formData.termsAccepted,
        // Left out when the box wasn't shown, so nobody is added unaware.
        ...(offersEnabled && { marketingOptOut: formData.marketingOptOut }),
        website:
          new FormData(e.currentTarget as HTMLFormElement)
            .get("website")
            ?.toString() ?? "",
        turnstileToken,
      };

      const result = await sendBookingEnquiry(emailData);

      if (result === "rate_limited") {
        umami.trackEvent("booking-form-error", {
          event_type: formData.eventType,
          error_type: "rate_limited",
        });

        toast({
          title: "Too Many Attempts",
          description:
            "You've sent a few enquiries in a short time. Please wait about 10 minutes and try again, or call or WhatsApp us.",
          variant: "destructive",
        });
      } else if (result === "verification_failed") {
        umami.trackEvent("booking-form-error", {
          event_type: formData.eventType,
          error_type: "verification_failed",
        });

        toast({
          title: "Spam Check Failed",
          description: "Please complete the check again and resend your enquiry.",
          variant: "destructive",
        });
      } else if (result === "sent") {
        // Track successful booking submission
        umami.trackBookingSuccess(formData.eventType);

        toast({
          title: "Booking Enquiry Submitted!",
          description:
            "Our team will contact you within 24 hours. We've emailed you a copy of your enquiry.",
        });

        // Reset form
        setFormData({
          fullName: "",
          phone: "",
          email: "",
          eventType: "",
          preferredDate: "",
          alternativeDate: "",
          checkInDate: "",
          checkOutDate: "",
          guests: "",
          budget: "",
          message: "",
          marketingOptOut: false,
          termsAccepted: false,
        });
      } else {
        // Track failed booking submission
        umami.trackEvent("booking-form-error", {
          event_type: formData.eventType,
          error_type: "email_send_failed",
        });

        toast({
          title: "Error Submitting Enquiry",
          description: "Please try again or contact us directly.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Booking submission error:", error);

      // Track error
      umami.trackEvent("booking-form-error", {
        event_type: formData.eventType,
        error_type: "exception",
      });

      toast({
        title: "Error Submitting Enquiry",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setAttempt((count) => count + 1);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-background rounded-2xl p-4 sm:p-8 md:p-10 shadow-soft">
      <h2 className="font-heading text-2xl text-forest mb-2">
        Booking Enquiry Form
      </h2>
      <p className="text-muted-foreground mb-8">
        Tell us the date, the type of event and how many guests.
      </p>

      <form onSubmit={handleSubmit} className="relative space-y-6">
        {/* Honeypot: hidden from people, bots fill it in */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute -left-2499.75 h-0 w-0 opacity-0"
        />
        {/* Personal Details */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="*:not-first:mt-2">
            <Label htmlFor="fullName" className="text-forest font-medium">
              Full Name <span className="text-gold-text">*</span>
            </Label>
            <Input
              id="fullName"
              required
              placeholder="Your full name"
              value={formData.fullName}
              onChange={(e) =>
                setFormData({ ...formData, fullName: e.target.value })
              }
            />
          </div>
          <div className="*:not-first:mt-2">
            <Label htmlFor="phone" className="text-forest font-medium">
              Phone Number <span className="text-gold-text">*</span>
            </Label>
            <Input
              id="phone"
              type="tel"
              required
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
            />
          </div>
        </div>

        <div className="*:not-first:mt-2">
          <Label htmlFor="email" className="text-forest font-medium">
            Email Address <span className="text-gold-text">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            required
            placeholder="your@email.com"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />
        </div>

        {/* Event Details */}
        <div className="*:not-first:mt-2">
          <Label htmlFor="eventType" className="text-forest font-medium">
            Event Type <span className="text-gold-text">*</span>
          </Label>
          <Select
            value={formData.eventType}
            onValueChange={(value) =>
              setFormData({ ...formData, eventType: value })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Select event type" />
            </SelectTrigger>
            <SelectContent>
              {eventTypes.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {formData.eventType === "Accommodation" ? (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="*:not-first:mt-2">
              <Label htmlFor="checkInDate" className="text-forest font-medium">
                Check-in Date <span className="text-gold-text">*</span>
              </Label>
              <Input
                id="checkInDate"
                type="date"
                required
                min={today || undefined}
                value={formData.checkInDate}
                onChange={(e) => {
                  const checkInDate = e.target.value;
                  setFormData({
                    ...formData,
                    checkInDate,
                    // Clear a check-out that is no longer after check-in.
                    checkOutDate:
                      checkInDate && formData.checkOutDate <= checkInDate
                        ? ""
                        : formData.checkOutDate,
                  });
                }}
              />
            </div>
            <div className="*:not-first:mt-2">
              <Label htmlFor="checkOutDate" className="text-forest font-medium">
                Check-out Date <span className="text-gold-text">*</span>
              </Label>
              <Input
                id="checkOutDate"
                type="date"
                required
                min={
                  formData.checkInDate
                    ? dayAfter(formData.checkInDate)
                    : today
                      ? dayAfter(today)
                      : undefined
                }
                value={formData.checkOutDate}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    checkOutDate: e.target.value,
                  })
                }
              />
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="*:not-first:mt-2">
              <Label
                htmlFor="preferredDate"
                className="text-forest font-medium"
              >
                Preferred Date <span className="text-gold-text">*</span>
              </Label>
              <Input
                id="preferredDate"
                type="date"
                required
                min={today || undefined}
                value={formData.preferredDate}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    preferredDate: e.target.value,
                  })
                }
              />
            </div>
            <div className="*:not-first:mt-2">
              <Label
                htmlFor="alternativeDate"
                className="text-forest font-medium"
              >
                Alternative Date
              </Label>
              <Input
                id="alternativeDate"
                type="date"
                min={today || undefined}
                value={formData.alternativeDate}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    alternativeDate: e.target.value,
                  })
                }
              />
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          <div className="*:not-first:mt-2">
            <Label htmlFor="guests" className="text-forest font-medium">
              Estimated Guests <span className="text-gold-text">*</span>
            </Label>
            <Input
              id="guests"
              type="number"
              required
              min="1"
              value={formData.guests}
              onChange={(e) =>
                setFormData({ ...formData, guests: e.target.value })
              }
            />
          </div>
          <div className="*:not-first:mt-2">
            <Label htmlFor="budget" className="text-forest font-medium">
              Budget Range{" "}
              <span className="text-muted-foreground text-sm">(optional)</span>
            </Label>
            <Select
              value={formData.budget}
              onValueChange={(value) =>
                setFormData({ ...formData, budget: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select budget range" />
              </SelectTrigger>
              <SelectContent>
                {budgetRanges.map((range) => (
                  <SelectItem key={range} value={range}>
                    {range}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="*:not-first:mt-2">
          <Label htmlFor="message" className="text-forest font-medium">
            Message / Special Requests
          </Label>
          <Textarea
            id="message"
            placeholder="Tell us more about your event, any special requirements, or questions you have..."
            rows={5}
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
          />
        </div>

        <div className="space-y-5">
          {offersEnabled && (
            <div className="flex items-start gap-3">
              <input
                id="marketingOptOut"
                type="checkbox"
                className={checkboxClass}
                aria-describedby="marketingOptOutHelp"
                checked={formData.marketingOptOut}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    marketingOptOut: e.target.checked,
                  })
                }
              />
              <div>
                <label
                  htmlFor="marketingOptOut"
                  className="block text-xs leading-5 text-forest"
                >
                  {OFFERS_OPT_OUT_LABEL}
                </label>
                <p
                  id="marketingOptOutHelp"
                  className="mt-1 text-xs leading-5 text-muted-foreground"
                >
                  {OFFERS_OPT_OUT_HELP}
                </p>
              </div>
            </div>
          )}

          {/* Links open in a new tab so a half-filled form isn't lost. */}
          <div className="flex items-start gap-3">
            <input
              id="termsAccepted"
              type="checkbox"
              required
              className={checkboxClass}
              checked={formData.termsAccepted}
              onChange={(e) =>
                setFormData({ ...formData, termsAccepted: e.target.checked })
              }
            />
            <label
              htmlFor="termsAccepted"
              className="text-xs leading-5 text-forest"
            >
              I have read and accept the{" "}
              <Link
                href="/terms"
                target="_blank"
                className="underline hover:text-forest-light"
              >
                Terms &amp; Conditions
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy"
                target="_blank"
                className="underline hover:text-forest-light"
              >
                Privacy Policy
              </Link>
              .
            </label>
          </div>
        </div>

        <TurnstileWidget key={attempt} onToken={setTurnstileToken} />

        <div className="space-y-2">
          <Button
            type="submit"
            variant="gold"
            size="xl"
            className="w-full disabled:shadow-none disabled:saturate-50 disabled:after:hidden"
            disabled={isSubmitting || !formData.termsAccepted}
            aria-describedby={formData.termsAccepted ? undefined : "termsHint"}
          >
            {isSubmitting ? "Submitting..." : "Submit Booking Enquiry"}
          </Button>
        </div>
        <p className="text-center text-sm text-muted-foreground">
          We reply within 24 hours. Want to see the grounds first? Ask for a
          site visit.
        </p>
      </form>
    </div>
  );
}
