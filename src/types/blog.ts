export interface Blog {
  id: number;
  title: string;
  slug: string;
  meta_title: string;
  meta_description: string;
  focus_keyword: string;
  short_description: string;
  content: string;
  author?: string;
  featured_image: string;
  status: "Draft" | "Published";
  created_at: string;
  updated_at?: string;
}
