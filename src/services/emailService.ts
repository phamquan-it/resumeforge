// src/services/emailService.ts
import type { CVData } from '../types';

export interface EmailData {
  to: string;
  cc?: string;
  bcc?: string;
  subject: string;
  message: string;
  cvData?: CVData;
}

// Gửi email qua Gmail compose URL (không cần EmailJS API/server).
// Mở tab Gmail với to/cc/su/body được điền sẵn.
export class EmailService {
  private static instance: EmailService;

  static getInstance(): EmailService {
    if (!EmailService.instance) {
      EmailService.instance = new EmailService();
    }
    return EmailService.instance;
  }

  // Gmail compose URL: https://mail.google.com/mail/u/0/?fs=1&to=..&cc=..&su=..&body=..&tf=cm
  generateGmailComposeLink(data: EmailData): string {
    const params = new URLSearchParams();
    params.set('fs', '1');
    if (data.to) params.set('to', data.to);
    if (data.cc) params.set('cc', data.cc);
    if (data.subject) params.set('su', data.subject);
    if (data.message) params.set('body', data.message);
    params.set('tf', 'cm');
    return `https://mail.google.com/mail/u/0/?${params.toString()}`;
  }

  // Tạo link chia sẻ CV
  generateCVLink(cvData: CVData): string {
    // Mã hóa dữ liệu CV thành base64 để share qua link
    const encoded = btoa(encodeURIComponent(JSON.stringify(cvData)));
    return `${window.location.origin}/share?cv=${encoded}`;
  }

  // Mở Gmail compose với to/su/body đã điền trong tab mới.
  sendEmail(data: EmailData): void {
    const link = this.generateGmailComposeLink(data);
    window.open(link, '_blank');
  }

  // Bí danh tương thích (giữ thành phần gọi cũ dùng sendViaMailTo).
  sendViaMailTo(data: EmailData): void {
    this.sendEmail(data);
  }
}
