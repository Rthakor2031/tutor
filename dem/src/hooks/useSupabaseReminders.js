'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export function useSupabaseReminders(options = {}) {
  const { limit = 50, page = 0, patientId } = options;
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const fetchReminders = async () => {
      try {
        setLoading(true);
        
        // Start building the query
        let query = supabase
          .from('reminders')
          .select('*, follow_ups(*)', { count: 'exact' })
          .order('due_date', { ascending: true })
          .range(page * limit, (page + 1) * limit - 1);
        
        // Filter by patient if provided
        if (patientId) {
          query = query.eq('patient_id', patientId);
        }
        
        const { data, error, count: totalCount } = await query;
        
        if (error) throw error;
        
        setReminders(data || []);
        setCount(totalCount || 0);
      } catch (err) {
        console.error('Error fetching reminders:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    
    fetchReminders();
  }, [limit, page, patientId]);
  
  const addReminder = async (reminderData) => {
    try {
      const { data, error } = await supabase
        .from('reminders')
        .insert(reminderData)
        .select()
        .single();
      
      if (error) throw error;
      
      setReminders(prev => [data, ...prev]);
      return { success: true, reminder: data };
    } catch (err) {
      console.error('Error adding reminder:', err);
      return { success: false, error: err.message };
    }
  };
  
  const updateReminder = async (id, updates) => {
    try {
      const { data, error } = await supabase
        .from('reminders')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      
      setReminders(prev => 
        prev.map(reminder => reminder.id === id ? data : reminder)
      );
      
      return { success: true, reminder: data };
    } catch (err) {
      console.error('Error updating reminder:', err);
      return { success: false, error: err.message };
    }
  };
  
  const deleteReminder = async (id) => {
    try {
      const { error } = await supabase
        .from('reminders')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      
      setReminders(prev => prev.filter(reminder => reminder.id !== id));
      return { success: true };
    } catch (err) {
      console.error('Error deleting reminder:', err);
      return { success: false, error: err.message };
    }
  };
  
  return {
    reminders,
    loading,
    error,
    count,
    addReminder,
    updateReminder,
    deleteReminder,
  };
}

export function useSupabaseReminder(id) {
  const [reminder, setReminder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    if (!id) return;
    
    const fetchReminder = async () => {
      try {
        setLoading(true);
        
        const { data, error } = await supabase
          .from('reminders')
          .select('*, follow_ups(*)')
          .eq('id', id)
          .single();
        
        if (error) throw error;
        
        setReminder(data);
      } catch (err) {
        console.error('Error fetching reminder:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    
    fetchReminder();
  }, [id]);
  
  const updateReminder = async (updates) => {
    try {
      const { data, error } = await supabase
        .from('reminders')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      
      setReminder(data);
      return { success: true, reminder: data };
    } catch (err) {
      console.error('Error updating reminder:', err);
      return { success: false, error: err.message };
    }
  };
  
  return {
    reminder,
    loading,
    error,
    updateReminder,
  };
}