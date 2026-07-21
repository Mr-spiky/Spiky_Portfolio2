"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Send, Mail, Phone, MapPin, Github, Linkedin, Twitter, MessageCircle, CheckCircle, Sparkles, Download, AlertCircle } from "lucide-react";
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer } from "@/lib/utils";
import { TurnstileWidget } from "./TurnstileWidget";
import { validateContactForm } from "@/lib/security";
import ResumeGateModal from "./ResumeGateModal";

export default function Contact() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [turnstileToken, setTurnstileToken] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [error, setError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const handleOptimize = async () => {
    if (!formData.message || formData.message.length < 5) return;

    setIsOptimizing(true);
    try {
      const res = await fetch("/api/optimize-message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: formData.message }),
      });
      const data = await res.json();
      if (data.polishedMessage) {
        setFormData(prev => ({ ...prev, message: data.polishedMessage }));
      }
    } catch (err) {
      console.error("Optimization failed", err);
    } finally {
      setIsOptimizing(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear error when user starts typing
    if (error) setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      // Validate form locally first
      const validation = validateContactForm(formData);
      if (!validation.valid) {
        setError(validation.errors[0]);
        setIsSubmitting(false);
        return;
      }

      // Check Turnstile token — show friendly message, don't hard-block
      if (!turnstileToken) {
        setError("Almost there! Please wait a second for the security check to complete, then try again.");
        setIsSubmitting(false);
        return;
      }

      // Send to secure API endpoint
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          turnstileToken,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send message");
      }

      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTurnstileToken("");
      console.log("✅ Message sent successfully");

      // Reset success message after 8 seconds
      setTimeout(() => setSubmitted(false), 8000);

    } catch (error: unknown) {
      console.error('Error sending message:', error);
      const msg = error instanceof Error ? error.message : "";
      if (msg.includes("rate") || msg.includes("429")) {
        setError("You've sent too many messages recently. Please wait a minute and try again.");
      } else if (msg.includes("CAPTCHA") || msg.includes("captcha") || msg.includes("turnstile")) {
        setError("Security check failed. Please refresh the page and try again.");
      } else {
        setError("Couldn't send your message right now. Please try again or email me directly at shivsim2005@gmail.com");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  type ContactInfo = {
    icon: any;
    title: string;
    content: string;
    href?: string;
    onClick?: () => void;
    color: string;
    download?: string;
  };

  const contactInfo: ContactInfo[] = [
    {
      icon: Mail,
      title: "Email",
      content: "hello@mrspiky.me",
      href: "mailto:hello@mrspiky.me",
      color: "text-red-500"
    },
    {
      icon: MapPin,
      title: "Location",
      content: "India (remote-friendly)",
      color: "text-blue-500"
    },
    {
      icon: Download,
      title: "Resume",
      content: "Download Securely",
      onClick: () => setIsResumeModalOpen(true),
      color: "text-purple-500",
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      name: "GitHub",
      href: "https://github.com/Mr-spiky",
      color: "hover:text-gray-900 dark:hover:text-white"
    },
    {
      icon: Linkedin,
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/shivam-kumar-58b63b32a/",
      color: "hover:text-blue-600"
    },
    {
      icon: Twitter,
      name: "Twitter",
      href: "https://twitter.com/mrspiky",
      color: "hover:text-blue-400"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gray-50 dark:bg-gray-800 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-5 dark:opacity-10"></div>
        <div className="absolute bottom-1/4 -right-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-5 dark:opacity-10"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-16"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <motion.div variants={fadeInUp} className="flex items-center justify-center gap-2 mb-4">
            <MessageCircle className="w-6 h-6 text-purple-600" />
            <span className="text-lg text-purple-600 font-semibold">Let's Work Together</span>
            <MessageCircle className="w-6 h-6 text-purple-600" />
          </motion.div>

          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6"
          >
            Get In <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Touch</span>
          </motion.h2>

          <motion.p
            variants={fadeInUp}
            className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
          >
            Have a project in mind or want to discuss opportunities?
            I'd love to hear from you. Let's create something amazing together!
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            variants={fadeInLeft}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-xl"
          >
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Send Message</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Fill out the form below and I'll get back to you within 24 hours! ✨
              </p>

            </div>

            {/* Success Message */}
            {submitted && (
              <motion.div
                className="mb-6 p-4 bg-green-100 dark:bg-green-900/20 border border-green-500 rounded-lg flex items-center gap-3"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="text-green-700 dark:text-green-300">
                  Message sent successfully! I'll get back to you within 24 hours. 🎉
                </span>
              </motion.div>
            )}

            {/* Error Message */}
            {error && (
              <motion.div
                className="mb-6 p-4 bg-red-100 dark:bg-red-900/20 border border-red-500 rounded-lg flex items-center gap-3"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <AlertCircle className="w-5 h-5 text-red-500" />
                <span className="text-red-700 dark:text-red-300">{error}</span>
              </motion.div>
            )}

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div variants={fadeInUp}>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-all duration-300 hover:border-purple-400 dark:hover:border-purple-500"
                    placeholder="Your Name"
                  />
                </motion.div>

                <motion.div variants={fadeInUp}>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-all duration-300 hover:border-purple-400 dark:hover:border-purple-500"
                    placeholder="your.email@example.com"
                  />
                </motion.div>
              </div>

              <motion.div variants={fadeInUp}>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-all duration-300 hover:border-purple-400 dark:hover:border-purple-500"
                  placeholder="What's this about?"
                />
              </motion.div>

              <motion.div variants={fadeInUp}>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Message *
                </label>
                <div className="relative">
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-all duration-300 resize-none hover:border-purple-400 dark:hover:border-purple-500 pr-12"
                    placeholder="Tell me about your project, ask a question, or just say hi! I'd love to hear from you. 🚀"
                  />
                  {/* AI Polish Button */}
                  <motion.button
                    type="button"
                    onClick={handleOptimize}
                    disabled={isOptimizing || !formData.message || formData.message.length < 5}
                    className="absolute bottom-4 right-4 p-2 rounded-full bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400 hover:bg-purple-200 dark:hover:bg-purple-900/60 transition-colors disabled:opacity-0 disabled:cursor-not-allowed"
                    title="Polish with AI"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {isOptimizing ? (
                      <div className="w-5 h-5 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Sparkles className="w-5 h-5" />
                    )}
                  </motion.button>
                </div>
              </motion.div>

              {/* Turnstile CAPTCHA Widget */}
              <motion.div variants={fadeInUp} className="w-full flex justify-center">
                <TurnstileWidget
                  siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ""}
                  onToken={(token) => setTurnstileToken(token)}
                  onExpire={() => {
                    setTurnstileToken("");
                    setError("CAPTCHA expired. Please complete it again.");
                  }}
                  theme="light"
                />
              </motion.div>

              <motion.button
                type="submit"
                disabled={isSubmitting || submitted}
                className={`group relative w-full px-8 py-4 rounded-lg text-white font-semibold transition-all duration-300 overflow-hidden ${
                  isSubmitting || submitted
                    ? 'bg-gray-400 dark:bg-gray-600 cursor-not-allowed'
                    : !turnstileToken
                    ? 'bg-purple-400 dark:bg-purple-700 cursor-wait'
                    : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:shadow-xl hover:shadow-purple-500/25'
                  }`}
                variants={fadeInUp}
                whileHover={!isSubmitting && !submitted ? { scale: 1.02 } : {}}
                whileTap={!isSubmitting && !submitted ? { scale: 0.98 } : {}}
              >
                {/* Animated background */}
                {!isSubmitting && !submitted && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                )}

                {/* Content */}
                <div className="relative z-10 flex items-center justify-center gap-3">
                  {isSubmitting ? (
                    <>
                      <motion.div
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      />
                      <span>Sending Message...</span>
                    </>
                  ) : submitted ? (
                    <>
                      <CheckCircle className="w-5 h-5 text-green-300" />
                      <span>Message Sent!</span>
                    </>
                  ) : !turnstileToken ? (
                    <>
                      <motion.div
                        className="w-4 h-4 border-2 border-white/60 border-t-white rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                      />
                      <span>Waiting for security check...</span>
                    </>
                  ) : (
                    <>
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                      >
                        <Send className="w-5 h-5" />
                      </motion.div>
                      <span>Send Message</span>
                      <Sparkles className="w-4 h-4 ml-1 opacity-75" />
                    </>
                  )}
                </div>

                {/* Glow effect */}
                {!isSubmitting && !submitted && (
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg blur opacity-75 group-hover:opacity-100 transition-opacity -z-10"></div>
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            variants={fadeInRight}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Contact Details */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Contact Information</h3>


              {contactInfo.map((info, index) => {
                const isPlainText = !info.href && !info.onClick;
                const Tag = isPlainText ? motion.div : motion.a;
                const tagProps = isPlainText ? {} : {
                  href: info.href || "#",
                  onClick: (e: React.MouseEvent) => {
                    if (info.onClick) { e.preventDefault(); info.onClick(); }
                  },
                  download: info.download || undefined,
                };
                return (
                  <Tag
                    key={info.title}
                    {...(tagProps as any)}
                    className="group flex items-center gap-4 p-4 bg-white dark:bg-gray-900 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                    whileHover={{ x: 10, scale: 1.02 }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className={`p-3 rounded-full bg-gray-100 dark:bg-gray-800 ${info.color} group-hover:scale-110 transition-transform`}>
                      <info.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white">{info.title}</h4>
                      <p className="text-gray-600 dark:text-gray-300">{info.content}</p>
                    </div>
                    {info.download && (
                      <motion.div
                        className="ml-auto"
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                      >
                        <Sparkles className="w-5 h-5 text-purple-500" />
                      </motion.div>
                    )}
                  </Tag>
                );
              })}

            </div>

            {/* Social Links */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Follow Me</h3>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group p-4 bg-white dark:bg-gray-900 rounded-xl shadow-lg hover:shadow-xl text-gray-600 dark:text-gray-300 ${social.color} transition-all duration-300`}
                    whileHover={{ y: -5, scale: 1.1 }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <social.icon className="w-6 h-6" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Fun Quote */}
            <motion.div
              className="p-6 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-2xl border border-purple-200 dark:border-purple-800"
              whileHover={{ scale: 1.02 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="flex items-start gap-3">
                <Sparkles className="w-6 h-6 text-purple-600 mt-1" />
                <div>
                  <p className="text-gray-700 dark:text-gray-300 italic mb-2">
                    "The best way to predict the future is to create it."
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">- Let's build something amazing together!</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Resume Gate Modal for Contact Section */}
      <ResumeGateModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />
    </section>
  );
}