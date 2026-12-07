'use client'

import { useState, useEffect, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { addDays, format, parseISO } from "date-fns";
import { LuPhone, LuMail, LuClock, LuMapPin } from 'react-icons/lu';
import { FaWhatsapp } from "react-icons/fa";

import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import companyData from "@/data/company.json";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import heroImage from "@/assets/images/cottages-front-lawn.jpg";
import { sendBookingEnquiry, type BookingEnquiryData } from "@/services/emailService";
import { umami } from "@/config/umami";
import { eventTypes, type EventType } from "@/lib/event-types";
import { whatsappUrl } from "@/lib/whatsapp";
import Image from 'next/image';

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

export default function BookNow({ initialEventType = "" }: { initialEventType?: EventType | "" }) {
  const { company } = companyData;

  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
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
  });

  // Set after mount so the pre-rendered page doesn't carry the build date.
  const today = useSyncExternalStore(subscribeNever, getToday, getServerToday);

  useEffect(() => {
    // Track page view for booking page
    umami.trackEvent('booking-page-view');
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Track form submission attempt
    umami.trackBookingSubmission(
      formData.eventType,
      parseInt(formData.guests) || 0,
      formData.budget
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
        website: new FormData(e.currentTarget as HTMLFormElement).get("website")?.toString() ?? "",
      };

      const success = await sendBookingEnquiry(emailData);

      if (success) {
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
        });
      } else {
        // Track failed booking submission
        umami.trackEvent('booking-form-error', {
          event_type: formData.eventType,
          error_type: 'email_send_failed'
        });

        toast({
          title: "Error Submitting Enquiry",
          description: "Please try again or contact us directly.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Booking submission error:', error);

      // Track error
      umami.trackEvent('booking-form-error', {
        event_type: formData.eventType,
        error_type: 'exception'
      });

      toast({
        title: "Error Submitting Enquiry",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>

      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image src={heroImage} alt="" fill sizes="100vw" className="object-cover object-center" preload />
          <div className="absolute inset-0 bg-forest-dark/70" />
        </div>
        <div className="relative z-10 container mx-auto px-4 md:px-8 text-center pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-gold font-medium tracking-widest uppercase text-sm mb-4">
              Start Planning
            </p>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold text-cream mb-6">
              Book With Us
            </h1>
            <p className="text-cream/90 text-lg max-w-2xl mx-auto">
              Ready to create unforgettable memories? Complete the form below
              and our team will get back to you within 24 hours.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="section-padding bg-cream">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className="bg-background rounded-2xl p-8 md:p-10 shadow-soft">
                <h2 className="font-heading text-2xl text-forest mb-2">
                  Booking Enquiry Form
                </h2>
                <p className="text-muted-foreground mb-8">
                  Fill in your details and we'll help plan your perfect event.
                </p>

                <form onSubmit={handleSubmit} className="relative space-y-6">
                  {/* Honeypot: hidden from people, bots fill it in */}
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="absolute -left-[9999px] h-0 w-0 opacity-0"
                  />
                  {/* Personal Details */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label
                        htmlFor="fullName"
                        className="text-forest font-medium"
                      >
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
                    <div className="space-y-2">
                      <Label
                        htmlFor="phone"
                        className="text-forest font-medium"
                      >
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

                  <div className="space-y-2">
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
                  <div className="space-y-2">
                    <Label
                      htmlFor="eventType"
                      className="text-forest font-medium"
                    >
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
                      <div className="space-y-2">
                        <Label
                          htmlFor="checkInDate"
                          className="text-forest font-medium"
                        >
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
                      <div className="space-y-2">
                        <Label
                          htmlFor="checkOutDate"
                          className="text-forest font-medium"
                        >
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
                      <div className="space-y-2">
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
                      <div className="space-y-2">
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
                    <div className="space-y-2">
                      <Label
                        htmlFor="guests"
                        className="text-forest font-medium"
                      >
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
                    <div className="space-y-2">
                      <Label
                        htmlFor="budget"
                        className="text-forest font-medium"
                      >
                        Budget Range{" "}
                        <span className="text-muted-foreground text-sm">
                          (optional)
                        </span>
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

                  <div className="space-y-2">
                    <Label
                      htmlFor="message"
                      className="text-forest font-medium"
                    >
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

                  <Button
                    type="submit"
                    variant="gold"
                    size="xl"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Submit Booking Enquiry"}
                  </Button>
                  <p className="text-center text-sm text-muted-foreground">
                    We reply within 24 hours. Want to see the grounds first? Ask for a site visit.
                  </p>
                </form>
              </div>
            </motion.div>

            {/* Contact Info Sidebar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-8"
            >
              {/* Quick Contact */}
              <div className="bg-forest rounded-2xl p-8 text-cream">
                <h3 className="font-heading text-xl mb-6">Quick Contact</h3>
                <ul className="space-y-5">
                  <li className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-cream/10 rounded-full flex items-center justify-center">
                      <LuPhone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-cream/70 text-sm">Call Us</p>
                      <a
                        href={`tel:${company.contact.phone}`}
                        className="hover:text-gold-on-dark transition-colors"
                        onClick={() => umami.trackContactInteraction('phone')}
                      >
                        <p className="font-medium">{company.contact.phone}</p>
                      </a>
                    </div>
                  </li>
                  <li>
                    <a
                      href={whatsappUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 hover:text-gold-on-dark transition-colors"
                      onClick={() => umami.trackContactInteraction('whatsapp')}
                    >
                      <div className="w-10 h-10 bg-cream/10 rounded-full flex items-center justify-center">
                        <FaWhatsapp className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-cream/70 text-sm">WhatsApp</p>
                        <p className="font-medium">{company.contact.phone}</p>
                      </div>
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${company.contact.email}`}
                      className="flex items-center gap-4 hover:text-gold-on-dark transition-colors"
                      onClick={() => umami.trackContactInteraction('email')}
                    >
                      <div className="w-10 h-10 bg-cream/10 rounded-full flex items-center justify-center">
                        <LuMail className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-cream/70 text-sm">Email</p>
                        <p className="font-medium text-sm">
                          info@greentulip.co.ke
                        </p>
                      </div>
                    </a>
                  </li>
                </ul>
              </div>

              {/* Operating Hours */}
              <div className="bg-secondary rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <LuClock className="h-5 w-5 text-gold-text" />
                  <h3 className="font-heading text-xl text-forest">
                    Operating Hours
                  </h3>
                </div>
                <ul className="space-y-3 text-sm">
                  <li className="flex justify-between">
                    <span className="text-muted-foreground">Weekdays</span>
                    <span className="text-forest font-medium">
                      7:00 AM - 10:00 PM
                    </span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-muted-foreground">Weekends</span>
                    <span className="text-forest font-medium">
                      7:00 AM - 10:00 PM
                    </span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-muted-foreground">Holidays</span>
                    <span className="text-forest font-medium">
                      7:00 AM - 10:00 PM
                    </span>
                  </li>
                  <br />
                  <li className="flex justify-between">
                    <span className="text-muted-foreground">Events</span>
                    <span className="text-forest font-medium">
                      By Appointment
                    </span>
                  </li>
                </ul>
              </div>

              {/* Location */}
              <div className="bg-secondary rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <LuMapPin className="h-5 w-5 text-gold-text" />
                  <h3 className="font-heading text-xl text-forest">Location</h3>
                </div>
                <p className="text-muted-foreground text-sm mb-4">
                  {company.name}
                  <br />
                  {company.address.town}, {company.address.city}
                  <br />
                  {company.address.country}
                </p>
                <Button variant="forest-outline" size="sm" asChild>
                  <a
                    href={company.address.location}
                    target="_blank"
                    onClick={() => umami.trackContactInteraction('directions')}
                  >
                    Get Directions
                  </a>
                </Button>
              </div>

              {/* Response Time */}
              <div className="bg-gold/10 border border-gold/30 rounded-2xl p-6 text-center">
                <p className="text-forest font-medium">
                  We typically respond to enquiries within{" "}
                  <span className="text-gold-text font-semibold">24 hours</span>
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
