'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export function useSupabasePatients(options = {}) {
  const { limit = 50, page = 0, filters = {} } = options;
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        setLoading(true);
        
        // Start building the query
        let query = supabase
          .from('patients')
          .select('*, follow_ups(*), documents(*), visa_status(*)', { count: 'exact' })
          .order('created_at', { ascending: false })
          .range(page * limit, (page + 1) * limit - 1);
        
        // Apply filters if provided
        if (filters.stage) {
          query = query.eq('stage', filters.stage);
        }
        
        if (filters.search) {
          query = query.or(`name.ilike.%${filters.search}%,email.ilike.%${filters.search}%,phone.ilike.%${filters.search}%`);
        }
        
        const { data, error, count: totalCount } = await query;
        
        if (error) throw error;
        
        setPatients(data || []);
        setCount(totalCount || 0);
      } catch (err) {
        console.error('Error fetching patients:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    
    fetchPatients();
  }, [limit, page, filters]);
  
  const addPatient = async (patientData) => {
    try {
      const { data, error } = await supabase
        .from('patients')
        .insert(patientData)
        .select()
        .single();
      
      if (error) throw error;
      
      setPatients(prev => [data, ...prev]);
      return { success: true, patient: data };
    } catch (err) {
      console.error('Error adding patient:', err);
      return { success: false, error: err.message };
    }
  };
  
  const updatePatient = async (id, updates) => {
    try {
      const { data, error } = await supabase
        .from('patients')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      
      setPatients(prev => 
        prev.map(patient => patient.id === id ? data : patient)
      );
      
      return { success: true, patient: data };
    } catch (err) {
      console.error('Error updating patient:', err);
      return { success: false, error: err.message };
    }
  };
  
  const deletePatient = async (id) => {
    try {
      const { error } = await supabase
        .from('patients')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      
      setPatients(prev => prev.filter(patient => patient.id !== id));
      return { success: true };
    } catch (err) {
      console.error('Error deleting patient:', err);
      return { success: false, error: err.message };
    }
  };
  
  return {
    patients,
    loading,
    error,
    count,
    addPatient,
    updatePatient,
    deletePatient,
  };
}

export function useSupabasePatient(id) {
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    if (!id) return;
    
    const fetchPatient = async () => {
      try {
        setLoading(true);
        
        const { data, error } = await supabase
          .from('patients')
          .select(`
            *,
            follow_ups(*),
            documents(*),
            visa_status(*)
          `)
          .eq('id', id)
          .single();
        
        if (error) throw error;
        
        setPatient(data);
      } catch (err) {
        console.error('Error fetching patient:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    
    fetchPatient();
  }, [id]);
  
  const updatePatient = async (updates) => {
    try {
      const { data, error } = await supabase
        .from('patients')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      
      setPatient(data);
      return { success: true, patient: data };
    } catch (err) {
      console.error('Error updating patient:', err);
      return { success: false, error: err.message };
    }
  };
  
  return {
    patient,
    loading,
    error,
    updatePatient,
  };
}