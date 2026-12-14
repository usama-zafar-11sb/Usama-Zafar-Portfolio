import { motion } from "framer-motion";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { FaFacebook, FaInstagram, FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { SiFiverr, SiUpwork } from "react-icons/si";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { profile } from "@/lib/portfolio-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import SectionHeading, { fadeUp } from "@/components/ui/section-heading";
import SpotlightCard from "@/components/ui/spotlight-card";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, staggerChildren: 0.12 },
  },
};

export default function ContactSection() {
  const { ref, isIntersecting } = useIntersectionObserver();
  const { toast } = useToast();
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formData.name ||
      !formData.email ||
      !formData.subject ||
      !formData.message
    ) {
      toast({
        title: "Please fill in all fields",
        description: "All fields are required to send a message.",
        // A validation prompt is a correctable warning, not a failure.
        variant: "warning",
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast({
        title: "Invalid email address",
        description: "Please enter a valid email address.",
        variant: "warning",
      });
      return;
    }

    const subject = encodeURIComponent(formData.subject);
    const body = encodeURIComponent(
      `From: ${formData.name} (${formData.email})\n\n${formData.message}`,
    );
    window.location.href = `mailto:${profile.contactEmail}?subject=${subject}&body=${body}`;
    toast({
      title: "Your email app is ready",
      description: "Review the message in your email app and send it from there.",
      variant: "success",
    });
  };

  const handleInputChange = (field: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const ensureAbsoluteUrl = (url: string) => {
    if (!url || url === "#") return "#";
    if (url.startsWith("http://") || url.startsWith("https://")) return url;
    return `https://${url}`;
  };

  const socialLinks = [
    {
      id: "facebook",
      label: "Facebook",
      icon: FaFacebook,
      href: ensureAbsoluteUrl(profile.socialFacebook),
      hover: "hover:border-[#1877F2]/50 hover:text-[#1877F2]",
    },
    {
      id: "instagram",
      label: "Instagram",
      icon: FaInstagram,
      href: ensureAbsoluteUrl(profile.socialInstagram),
      hover: "hover:border-[#E1306C]/50 hover:text-[#E1306C]",
    },
    {
      id: "github",
      label: "GitHub",
      icon: FaGithub,
      href: ensureAbsoluteUrl(profile.socialGithub),
      hover: "hover:border-foreground/40 hover:text-foreground",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      icon: FaLinkedin,
      href: ensureAbsoluteUrl(profile.socialLinkedin),
      hover: "hover:border-[#0A66C2]/50 hover:text-[#0A66C2]",
    },
    {
      // `id` stays "twitter" to match the `socialTwitter` profile field it reads
      // from; only the public-facing branding is X.
      id: "twitter",
      label: "X",
      icon: FaXTwitter,
      href: ensureAbsoluteUrl(profile.socialTwitter),
      // X dropped the bird-blue for a monochrome mark, so it tints toward the
      // foreground like GitHub rather than the retired #1DA1F2.
      hover: "hover:border-foreground/40 hover:text-foreground",
    },
    {
      id: "upwork",
      label: "Upwork",
      icon: SiUpwork,
      href: ensureAbsoluteUrl(profile.socialUpwork),
      hover: "hover:border-[#14A800]/50 hover:text-[#14A800]",
    },
    {
      id: "fiverr",
      label: "Fiverr",
      icon: SiFiverr,
      href: ensureAbsoluteUrl(profile.socialFiverr),
      hover: "hover:border-[#1DBF73]/50 hover:text-[#1DBF73]",
    },
  ];

  const contactDetails = [
    {
      icon: Mail,
      label: "Email",
      value: profile.contactEmail,
      testId: "contact-email",
      tint: "text-primary",
      tintBg: "bg-primary/10",
    },
    {
      icon: Phone,
      label: "Phone",
      value: profile.contactPhone,
      testId: "contact-phone",
      tint: "text-accent",
      tintBg: "bg-accent/10",
    },
    {
      icon: MapPin,
      label: "Location",
      value: profile.contactLocation,
      testId: "contact-location",
      tint: "text-success",
      tintBg: "bg-success/10",
    },
  ];

  return (
    <section
      id="contact"
      className="section-y section-x relative overflow-hidden"
      ref={ref}
    >
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-primary/[0.07] blur-[140px]"
        aria-hidden="true"
      />

      <motion.div
        className="container-page relative z-10"
        initial="hidden"
        animate={isIntersecting ? "visible" : "hidden"}
        variants={containerVariants}
      >
        <SectionHeading
          eyebrow="Connect"
          title={
            <>
              Get In <span className="gradient-text">Touch</span>
            </>
          }
          description="Ready to bring your ideas to life? Let's discuss your next project and create something amazing together."
        />

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Details + socials */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <motion.div variants={fadeUp}>
              <SpotlightCard
                className="p-7 md:p-8"
                data-testid="card-contact-info"
              >
                <h3 className="mb-7 text-xl font-bold md:text-2xl">
                  Contact Information
                </h3>

                <ul className="space-y-5">
                  {contactDetails.map((detail) => (
                    <li
                      key={detail.label}
                      className="group flex items-start gap-4"
                      data-testid={detail.testId}
                    >
                      <span
                        className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${detail.tintBg} ${detail.tint} transition-transform duration-500 ease-spring group-hover:scale-110`}
                      >
                        <detail.icon size={18} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          {detail.label}
                        </p>
                        <p className="mt-1 break-words font-semibold text-foreground">
                          {detail.value}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </motion.div>

            <motion.div variants={fadeUp}>
              <SpotlightCard
                className="p-7 md:p-8"
                data-testid="card-social-links"
              >
                <h3 className="mb-6 text-lg font-bold">
                  Let's Connect on Socials
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {socialLinks.map((social) => (
                    <a
                      key={social.id}
                      href={social.href}
                      target={social.href === "#" ? undefined : "_blank"}
                      rel={
                        social.href === "#" ? undefined : "noopener noreferrer"
                      }
                      aria-disabled={social.href === "#"}
                      onClick={(e) => {
                        if (social.href === "#") e.preventDefault();
                      }}
                      className={`grid h-12 w-12 place-items-center rounded-2xl border border-border/70 bg-foreground/[0.02] text-muted-foreground transition-all duration-300 ease-out-quint hover:-translate-y-1 hover:shadow-lg ${social.hover}`}
                      data-testid={`link-${social.id}`}
                      aria-label={social.label}
                      title={social.label}
                    >
                      <social.icon size={20} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          </div>

          {/* Form */}
          <motion.div variants={fadeUp} className="lg:col-span-7">
            <SpotlightCard
              className="p-7 md:p-9"
              data-testid="card-contact-form"
            >
              <h3 className="mb-7 text-xl font-bold md:text-2xl">
                Send a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label
                      htmlFor="name"
                      className="text-sm font-medium text-muted-foreground"
                    >
                      Name
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={(e) =>
                        handleInputChange("name", e.target.value)
                      }
                      className="h-12"
                      data-testid="input-name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label
                      htmlFor="email"
                      className="text-sm font-medium text-muted-foreground"
                    >
                      Email
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) =>
                        handleInputChange("email", e.target.value)
                      }
                      className="h-12"
                      data-testid="input-email"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="subject"
                    className="text-sm font-medium text-muted-foreground"
                  >
                    Subject
                  </Label>
                  <Input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="Project Discussion"
                    value={formData.subject}
                    onChange={(e) =>
                      handleInputChange("subject", e.target.value)
                    }
                    className="h-12"
                    data-testid="input-subject"
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="message"
                    className="text-sm font-medium text-muted-foreground"
                  >
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Tell me about your project..."
                    value={formData.message}
                    onChange={(e) =>
                      handleInputChange("message", e.target.value)
                    }
                    className="min-h-[150px] resize-none"
                    data-testid="textarea-message"
                  />
                </div>

                <Button
                  type="submit"
                  size="xl"
                  className="group w-full"
                  data-testid="button-submit-message"
                >
                  <>
                      Send Message
                      <Send className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </>
                </Button>
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
