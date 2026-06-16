export interface BusinessCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export const BUSINESS_CATEGORIES: BusinessCategory[] = [
  { id: 'restaurant', name: 'Restaurant & Dining', icon: '🍽️', color: '#ef4444' },
  { id: 'cafe', name: 'Cafe & Bakery', icon: '☕', color: '#f97316' },
  { id: 'it_services', name: 'IT Services & Tech', icon: '💻', color: '#3b82f6' },
  { id: 'real_estate', name: 'Real Estate', icon: '🏠', color: '#10b981' },
  { id: 'construction', name: 'Construction', icon: '🏗️', color: '#8b5cf6' },
  { id: 'plumbing', name: 'Plumbing', icon: '🔧', color: '#64748b' },
  { id: 'electrical', name: 'Electrical', icon: '⚡', color: '#eab308' },
  { id: 'legal', name: 'Legal Services', icon: '⚖️', color: '#1e293b' },
  { id: 'accounting', name: 'Accounting', icon: '🧾', color: '#0ea5e9' },
  { id: 'consulting', name: 'Consulting & Business', icon: '💼', color: '#475569' },
  { id: 'marketing', name: 'Marketing & PR', icon: '📣', color: '#ec4899' },
  { id: 'healthcare', name: 'Healthcare & Clinic', icon: '⚕️', color: '#14b8a6' },
  { id: 'fitness', name: 'Fitness & Gym', icon: '💪', color: '#f43f5e' },
  { id: 'wellness', name: 'Spa & Wellness', icon: '💆', color: '#fb7185' },
  { id: 'salon', name: 'Salon & Beauty', icon: '✂️', color: '#d946ef' },
  { id: 'automotive', name: 'Automotive & Garage', icon: '🚗', color: '#334155' },
  { id: 'logistics', name: 'Logistics & Transport', icon: '🚚', color: '#f59e0b' },
  { id: 'retail', name: 'Retail Store', icon: '🛒', color: '#84cc16' },
  { id: 'grocery', name: 'Grocery & Supermarket', icon: '🥬', color: '#22c55e' },
  { id: 'clothing', name: 'Clothing & Apparel', icon: '👔', color: '#c026d3' },
  { id: 'education', name: 'Education & Tutors', icon: '🎓', color: '#6366f1' },
  { id: 'bookstore', name: 'Bookstore', icon: '📚', color: '#8b5cf6' },
  { id: 'entertainment', name: 'Entertainment & Events', icon: '🎵', color: '#f43f5e' },
  { id: 'travel', name: 'Travel & Tourism', icon: '✈️', color: '#0ea5e9' },
  { id: 'photography', name: 'Photography', icon: '📸', color: '#64748b' },
  { id: 'art_design', name: 'Art & Design', icon: '🎨', color: '#d946ef' },
  { id: 'insurance', name: 'Insurance', icon: '☂️', color: '#0284c7' },
  { id: 'finance', name: 'Finance & Banking', icon: '🏦', color: '#0f766e' },
  { id: 'cleaning', name: 'Cleaning Services', icon: '🧹', color: '#10b981' },
  { id: 'manufacturing', name: 'Manufacturing', icon: '🏭', color: '#475569' },
  { id: 'architecture', name: 'Architecture', icon: '📐', color: '#3b82f6' },
  { id: 'agriculture', name: 'Agriculture & Farming', icon: '🌱', color: '#84cc16' },
  { id: 'interior_design', name: 'Interior Design', icon: '🛋️', color: '#c026d3' },
  { id: 'hotel', name: 'Hotel & Lodging', icon: '🏨', color: '#6366f1' },
  { id: 'bed_breakfast', name: 'Bed & Breakfast', icon: '🛏️', color: '#8b5cf6' },
  { id: 'chef', name: 'Catering & Chef', icon: '🧑‍🍳', color: '#ef4444' },
  { id: 'pizzeria', name: 'Pizzeria & Fast Food', icon: '🍕', color: '#f97316' },
  { id: 'bar', name: 'Bar & Lounge', icon: '🍸', color: '#be123c' },
  { id: 'mobile_repair', name: 'Mobile Repair', icon: '📱', color: '#3b82f6' },
  { id: 'device_repair', name: 'Electronics Repair', icon: '🖥️', color: '#0ea5e9' },
  { id: 'appliance_repair', name: 'Appliance Repair', icon: '📺', color: '#64748b' },
  { id: 'general_service', name: 'General Service', icon: '⚙️', color: '#475569' },
  { id: 'other', name: 'Other Business', icon: '⭐', color: '#94a3b8' },
];

export function getCategoryById(id: string): BusinessCategory {
  return BUSINESS_CATEGORIES.find(c => c.id === id) || BUSINESS_CATEGORIES[BUSINESS_CATEGORIES.length - 1];
}
