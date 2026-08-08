export interface Notification {
  id: number;
 type: 'contact' | 'blog' | 'career';
  reference_id: number;
  message: string;
  is_read: number;
  created_at: string;
}
