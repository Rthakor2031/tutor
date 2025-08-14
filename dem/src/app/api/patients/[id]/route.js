// src/app/api/patients/[id]/route.js
import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

// GET /api/patients/[id] - Get single patient with full details
export async function GET(request, { params }) {
  try {
    const { id } = params

    const { data: patient, error } = await supabase
      .from('patients')
      .select(`
        *,
        follow_ups (
          id,
          date,
          type,
          notes,
          next_action,
          stage_completed,
          completed_by,
          stage_remarks,
          created_at,
          reminders (*)
        ),
        documents (*),
        visa_status (*),
        reminders (*)
      `)
      .eq('id', id)
      .single()

    if (error) {
      if (error.code === 'PGRST116') {
        return NextResponse.json(
          { error: 'Patient not found' },
          { status: 404 }
        )
      }
      console.error('Error fetching patient:', error)
      return NextResponse.json(
        { error: 'Failed to fetch patient' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      patient,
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

// PUT /api/patients/[id] - Update patient
export async function PUT(request, { params }) {
  try {
    const { id } = params
    const updateData = await request.json()

    const { data: patient, error } = await supabase
      .from('patients')
      .update(updateData)
      .eq('id', id)
      .select()
      .single()

    if (error) {
      if (error.code === 'PGRST116') {
        return NextResponse.json(
          { error: 'Patient not found' },
          { status: 404 }
        )
      }
      console.error('Error updating patient:', error)
      return NextResponse.json(
        { error: 'Failed to update patient' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      patient,
      success: true,
      message: 'Patient updated successfully'
    })

  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// DELETE /api/patients/[id] - Delete patient
export async function DELETE(request, { params }) {
  try {
    const { id } = params

    const { error } = await supabase
      .from('patients')
      .delete()
      .eq('id', id)

    if (error) {
      console.error('Error deleting patient:', error)
      return NextResponse.json(
        { error: 'Failed to delete patient' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Patient deleted successfully'
    })

  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}