import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  title: string;
  subtitle?: string;
  summary?: string;
  image?: string;
  repo?: string;
  live?: string;
  duration?: string;
}

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './portfolio.html',
  styleUrls: ['./portfolio.scss']
})
export class PortfolioComponent {
  projects: Project[] = [
    {
      title: 'Vendor Management Portal',
      subtitle: 'Mobile-first portal for vendor management',
      summary: 'Manage vendors, products, order history, and ratings with role-based authentication.',
      image: 'assets/projects/vendor-management-portal.jpg',
      repo: 'https://github.com/ShreyalBangera/vendor-management-app',
      duration: 'Jan 2025 – Present'
    },
    {
      title: 'User Activity Monitoring System (UAM)',
      subtitle: 'Secure activity tracking system',
      summary: 'Monitor user login/logout events with JWT authentication and role-based access.',
      image: 'assets/projects/user-activity-monitoring-system.jpg',
      repo: 'https://github.com/ShreyalBangera/User-Activity-monitor',
      duration: 'Jan 2025 – Present'
    }
  ];
}
