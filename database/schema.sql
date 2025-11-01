-- Create projects table
CREATE TABLE projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  client TEXT NOT NULL,
  description TEXT NOT NULL,
  completed TEXT NOT NULL,
  project_type TEXT NOT NULL CHECK (project_type IN ('kitchen', 'bathroom', 'addition', 'custom-home', 'basement', 'outdoor', 'whole-house', 'other')),
  images TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- Create policy for public read access (portfolio page)
CREATE POLICY "Public can view projects" ON projects
  FOR SELECT USING (true);

-- Create policy for admin write access (you'll need to set up authentication)
-- For now, we'll allow all operations since you're using password protection in the app
CREATE POLICY "Admin can manage projects" ON projects
  FOR ALL USING (true);

-- Create storage bucket for project images
INSERT INTO storage.buckets (id, name, public) VALUES ('project-images', 'project-images', true);

-- Create storage policy for public read access
CREATE POLICY "Public can view project images" ON storage.objects
  FOR SELECT USING (bucket_id = 'project-images');

-- Create storage policy for upload (you can restrict this later)
CREATE POLICY "Admin can upload project images" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'project-images');

-- Create storage policy for delete (you can restrict this later)  
CREATE POLICY "Admin can delete project images" ON storage.objects
  FOR DELETE USING (bucket_id = 'project-images');

-- Create function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_projects_updated_at 
  BEFORE UPDATE ON projects 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert sample data (optional - remove if you want to start fresh)
-- INSERT INTO projects (title, client, description, completed, project_type, images) VALUES
-- ('KITCHEN RENOVATION SAMPLE', 'Sample Client', 'This is a sample project for testing', 'November 2024', 'kitchen', '{}');