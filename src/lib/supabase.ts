import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database Types
export interface Project {
  id: string
  title: string
  client: string
  description: string
  completed: string
  project_type: string
  images: string[]
  created_at: string
  updated_at: string
}

// Helper functions for projects
export const projectsApi = {
  // Get all projects
  async getAll() {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data
  },

  // Get project by ID
  async getById(id: string) {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) throw error
    return data
  },

  // Create new project
  async create(project: Omit<Project, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('projects')
      .insert([project])
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // Update project
  async update(id: string, updates: Partial<Omit<Project, 'id' | 'created_at' | 'updated_at'>>) {
    const { data, error } = await supabase
      .from('projects')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // Delete project
  async delete(id: string) {
    const { error } = await supabase
      .from('projects')
      .delete()
      .eq('id', id)
    
    if (error) throw error
    return true
  }
}

// Storage functions for project images
export const storageApi = {
  // Upload image to Supabase Storage
  async uploadImage(file: File, projectId: string): Promise<string> {
    const fileExt = file.name.split('.').pop()
    const fileName = `${projectId}/${Date.now()}.${fileExt}`
    
    const { data, error } = await supabase.storage
      .from('project-images')
      .upload(fileName, file)
    
    if (error) throw error
    
    // Get public URL
    const { data: urlData } = supabase.storage
      .from('project-images')
      .getPublicUrl(fileName)
    
    return urlData.publicUrl
  },

  // Delete image from storage
  async deleteImage(imageUrl: string) {
    // Extract filename from URL
    const fileName = imageUrl.split('/').slice(-2).join('/')
    
    const { error } = await supabase.storage
      .from('project-images')
      .remove([fileName])
    
    if (error) throw error
    return true
  }
}