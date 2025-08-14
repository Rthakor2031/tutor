// src/app/api/followups/route.js
import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

// POST /api/followups - Create new follow-up
export async function POST(request) {
  try {
    const followUpData = await request.json()

    if (!followUpData.patient_id || !followUpData.notes) {
      return NextResponse.json(
        { error: 'Patient ID and notes are required' },
        { status: 400 }
      )
    }

    const { data: followUp, error } = await supabase
      .from('follow_ups')
      .insert({
        patient_id: followUpData.patient_id,
        date: followUpData.date || new Date().toISOString().split('T')[0],
        type: followUpData.type || 'call',
        notes: followUpData.notes,
        next_action: followUpData.nextAction,
        stage_completed: followUpData.stageCompleted,
        completed_by: followUpData.completedBy,
        stage_remarks: followUpData.stageRemarks
      })
      .select()
      .single()

    if (error) {
      console.error('Error creating follow-up:', error)
      return NextResponse.json(
        { error: 'Failed to create follow-up' },
        { status: 500 }
      )
    }

    // If reminder is set, create reminder record
    if (followUpData.setReminder && followUpData.reminderDate && followUpData.nextAction) {
      const { error: reminderError } = await supabase
        .from('reminders')
        .insert({
          follow_up_id: followUp.id,
          patient_id: followUpData.patient_id,
          due_date: followUpData.reminderDate,
          type: followUpData.reminderType || 'one-time',
          priority: followUpData.priority || 'normal',
          enabled: true
        })

      if (reminderError) {
        console.error('Error creating reminder:', reminderError)
        // Don't fail the entire request if reminder creation fails
      }
    }

    return NextResponse.json({
      followUp,
      success: true,
      message: 'Follow-up created successfully'
    })

  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// GET /api/followups - Get follow-ups with filters
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const patientId = searchParams.get('patient_id')
    const limit = searchParams.get('limit') || 50
    const offset = searchParams.get('offset') || 0

    let query = supabase
      .from('follow_ups')
      .select(`
        *,
        patients (name, phone, email),
        reminders (*)
      `)
      .order('date', { ascending: false })
      .range(offset, offset + limit - 1)

    if (patientId) {
      query = query.eq('patient_id', patientId)
    }

    const { data: followUps, error } = await query

    if (error) {
      console.error('Error fetching follow-ups:', error)
      return NextResponse.json(
        { error: 'Failed to fetch follow-ups' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      followUps,
      success: true
    })

  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}