import { createClient } from '@supabase/supabase-js'

// Supabase Konfiguration
// Du musst ein kostenloses Supabase-Projekt erstellen: https://supabase.com
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || ''
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

export const supabase = supabaseUrl && supabaseKey 
  ? createClient(supabaseUrl, supabaseKey)
  : null

// Prüfen ob Supabase konfiguriert ist
export const isSupabaseConfigured = () => {
  return supabase !== null
}

// Haushalt-Code für Synchronisation
export const HOUSEHOLD_KEY = 'judgevin_household_code'

export const getHouseholdCode = () => {
  return localStorage.getItem(HOUSEHOLD_KEY)
}

export const setHouseholdCode = (code) => {
  localStorage.setItem(HOUSEHOLD_KEY, code)
}

// Weine aus der Cloud laden
export async function fetchCloudWines(householdCode) {
  if (!supabase || !householdCode) return []
  
  try {
    const { data, error } = await supabase
      .from('wines')
      .select('*')
      .eq('household_code', householdCode)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data || []
  } catch (error) {
    console.error('Fehler beim Laden der Weine:', error)
    return []
  }
}

// Wein in die Cloud speichern
export async function saveCloudWine(wine, householdCode) {
  if (!supabase || !householdCode) return null
  
  try {
    const { data, error } = await supabase
      .from('wines')
      .insert([{ ...wine, household_code: householdCode }])
      .select()
      .single()
    
    if (error) throw error
    return data
  } catch (error) {
    console.error('Fehler beim Speichern:', error)
    return null
  }
}

// Wein aktualisieren
export async function updateCloudWine(wine) {
  if (!supabase) return null
  
  try {
    const { data, error } = await supabase
      .from('wines')
      .update(wine)
      .eq('id', wine.id)
      .select()
      .single()
    
    if (error) throw error
    return data
  } catch (error) {
    console.error('Fehler beim Aktualisieren:', error)
    return null
  }
}

// Wein löschen
export async function deleteCloudWine(id) {
  if (!supabase) return false
  
  try {
    const { error } = await supabase
      .from('wines')
      .delete()
      .eq('id', id)
    
    if (error) throw error
    return true
  } catch (error) {
    console.error('Fehler beim Löschen:', error)
    return false
  }
}

// Echtzeit-Updates abonnieren
export function subscribeToWines(householdCode, callback) {
  if (!supabase || !householdCode) return null
  
  return supabase
    .channel('wines-channel')
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'wines',
        filter: `household_code=eq.${householdCode}`
      },
      callback
    )
    .subscribe()
}

