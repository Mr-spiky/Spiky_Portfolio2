# 🔐 Environment Variables Setup Guide

This guide explains how to set up all necessary environment variables for the security features implemented in this portfolio.

## 📁 File Location

Create a `.env.local` file in the root directory of your project:

```bash
touch .env.local
```

## 🔒 Required Variables

### 1. Cloudflare Turnstile (Bot Protection)

Turnstile is a lightweight, privacy-focused CAPTCHA alternative to Google reCAPTCHA.

**Get your keys:**
1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Navigate to **Turnstile** in the left sidebar
3. Click **Create Site**
4. Fill in the details:
   - **Site name:** `Spiky Portfolio`
   - **Domain:** Your portfolio domain (e.g., `spiky-portfolio.vercel.app`)
   - **Mode:** Select "Managed"
5. Copy the keys

**Add to `.env.local`:**
```bash
# Cloudflare Turnstile - Bot Protection
NEXT_PUBLIC_TURNSTILE_SITE_KEY=your_site_key_here
TURNSTILE_SECRET_KEY=your_secret_key_here
```

⚠️ **Important:**
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is exposed to the browser (it's okay!)
- `TURNSTILE_SECRET_KEY` is secret - **never** commit to git

---

### 2. Email Configuration (Contact Form)

Choose ONE of these options:

#### Option A: EmailJS (Recommended - Easiest Setup)

1. Go to [EmailJS](https://www.emailjs.com/)
2. Sign up (free tier available)
3. Create a new email service (Gmail, Outlook, etc.)
4. Create an email template
5. Copy your credentials:

**Add to `.env.local`:**
```bash
# EmailJS Configuration
EMAILJS_SERVICE_ID=service_xxxxxxxx
EMAILJS_TEMPLATE_ID=template_xxxxxxxx
EMAILJS_PUBLIC_KEY=your_public_key_here

# Your email to receive messages
CONTACT_EMAIL=your-email@gmail.com
```

#### Option B: SendGrid

1. Go to [SendGrid](https://sendgrid.com/)
2. Sign up and verify your email
3. Create an API key (Settings → API Keys)
4. Verify a sender email

**Add to `.env.local`:**
```bash
# SendGrid Configuration
SENDGRID_API_KEY=SG.your_api_key_here
SENDGRID_FROM_EMAIL=noreply@yourportfolio.com
CONTACT_EMAIL=your-email@gmail.com
```

#### Option C: Resend (Modern Alternative)

1. Go to [Resend](https://resend.com/)
2. Create an account
3. Get your API key

**Add to `.env.local`:**
```bash
# Resend Configuration
RESEND_API_KEY=re_your_api_key_here
CONTACT_EMAIL=your-email@gmail.com
```

---

### 3. Google Gemini API (AI Features)

For AI-powered project explanations and chat:

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create an API key
3. Enable Generative Language API in Google Cloud

**Add to `.env.local`:**
```bash
# Google Gemini API - AI Features
GOOGLE_GENERATIVE_AI_KEY=your_gemini_key_here
```

---

### 4. OpenRouter API (Alternative AI)

If using OpenRouter instead of direct Gemini:

1. Go to [OpenRouter](https://openrouter.ai/)
2. Sign up and get your API key
3. Check available models

**Add to `.env.local`:**
```bash
# OpenRouter - Alternative AI Service
OPENROUTER_API_KEY=sk-or-your-openrouter-key
```

---

## 📋 Complete `.env.local` Template

```bash
# ====================================
# 🔐 SECURITY & CAPTCHA
# ====================================
NEXT_PUBLIC_TURNSTILE_SITE_KEY=your_site_key_here
TURNSTILE_SECRET_KEY=your_secret_key_here

# ====================================
# 📧 EMAIL SERVICE (Choose One)
# ====================================

# Option 1: EmailJS
EMAILJS_SERVICE_ID=service_xxxxxxxx
EMAILJS_TEMPLATE_ID=template_xxxxxxxx
EMAILJS_PUBLIC_KEY=your_public_key_here

# Option 2: SendGrid (uncomment if using)
# SENDGRID_API_KEY=SG.your_api_key_here
# SENDGRID_FROM_EMAIL=noreply@yourportfolio.com

# Option 3: Resend (uncomment if using)
# RESEND_API_KEY=re_your_api_key_here

# General
CONTACT_EMAIL=your-email@gmail.com

# ====================================
# 🤖 AI SERVICES (Choose One)
# ====================================

# Option 1: Google Gemini
GOOGLE_GENERATIVE_AI_KEY=your_gemini_key_here

# Option 2: OpenRouter
# OPENROUTER_API_KEY=sk-or-your-openrouter-key

# ====================================
# 🌐 DEPLOYMENT
# ====================================
NEXT_PUBLIC_SITE_URL=https://your-portfolio.vercel.app
NODE_ENV=production
```

---

## ✅ Verification Checklist

After setting up your `.env.local`:

- [ ] Turnstile keys are correct
- [ ] Email service is configured
- [ ] AI service is configured
- [ ] `CONTACT_EMAIL` is your actual email
- [ ] No keys are committed to git
- [ ] `.env.local` is in `.gitignore`

---

## 🚀 Testing Environment Variables

Test that your environment is properly configured:

```bash
# Verify Turnstile
npm run dev
# Try submitting the contact form - Turnstile should appear

# Check API connectivity
curl -X GET http://localhost:3000/api/download-cert?id=1

# View logs for any errors
# Check browser console for Turnstile loading
```

---

## 🔐 Security Best Practices

### DO:
✅ Store secrets in `.env.local` (local only)  
✅ Use `NEXT_PUBLIC_` prefix only for client-side safe values  
✅ Never commit `.env.local` to git  
✅ Rotate API keys regularly  
✅ Use strong, unique keys for production

### DON'T:
❌ Commit `.env.local` to git  
❌ Share API keys  
❌ Use development keys in production  
❌ Hardcode secrets in source code  
❌ Log sensitive values

---

## 🆘 Troubleshooting

### Turnstile Not Loading?
```bash
# Check if Cloudflare domain is correct
# Verify NEXT_PUBLIC_TURNSTILE_SITE_KEY is set
# Clear browser cache and reload
```

### EmailJS Not Sending?
```bash
# Verify service ID and template ID are correct
# Check that your email service is configured in EmailJS dashboard
# Ensure verification email was sent
```

### API Keys Not Loading?
```bash
# Restart dev server after adding .env.local
npm run dev

# Verify variables are accessible
console.log(process.env.TURNSTILE_SECRET_KEY) // Should not be undefined
```

---

## 📚 Useful Resources

- [Cloudflare Turnstile Docs](https://developers.cloudflare.com/turnstile/)
- [EmailJS Docs](https://www.emailjs.com/docs/)
- [SendGrid Docs](https://docs.sendgrid.com/)
- [Google Gemini API](https://ai.google.dev/)
- [OpenRouter Docs](https://openrouter.ai/docs)
- [Next.js Environment Variables](https://nextjs.org/docs/basic-features/environment-variables)

---

## 🎯 Next Steps

1. **Set up `.env.local`** with at least Turnstile + Email
2. **Test locally** with `npm run dev`
3. **Deploy to Vercel** and add environment variables there too
4. **Monitor logs** for any security issues

Remember: **Good security starts with good configuration!** 🛡️

