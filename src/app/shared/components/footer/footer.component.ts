import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  currentYear: number = new Date().getFullYear();
  
  socialLinks = [
    { icon: 'facebook', url: 'https://facebook.com' },
    { icon: 'twitter', url: 'https://twitter.com' },
    { icon: 'instagram', url: 'https://instagram.com' },
    { icon: 'linkedin', url: 'https://linkedin.com' },
    { icon: 'youtube', url: 'https://youtube.com' }
  ];
  
  quickLinks = [
    { title: 'About Us', path: '/about' },
    { title: 'Contact Us', path: '/contact' },
    { title: 'FAQs', path: '/faq' },
    { title: 'Shipping Policy', path: '/shipping-policy' },
    { title: 'Return Policy', path: '/return-policy' },
    { title: 'Privacy Policy', path: '/privacy-policy' },
    { title: 'Terms & Conditions', path: '/terms' }
  ];
  
  contactInfo = {
    address: '123 E-Commerce Street, City, Country',
    phone: '+1 234 567 8900',
    email: 'support@ecommerce.com',
    hours: 'Monday - Friday: 9:00 AM - 6:00 PM'
  };
}
