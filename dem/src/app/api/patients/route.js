// src/app/api/patients/route.js
import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

// GET /api/patients - Get all patients with filters
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const stage = searchParams.get('stage')
    const search = searchParams.get('search')
    const limit = searchParams.get('limit') || 50
    const offset = searchParams.get('offset') || 0

    let query = supabase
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
          reminders (*)
        ),
        documents (*),
        visa_status (*),
        reminders (*)
      `)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1)

    // Apply filters
    if (stage && stage !== 'all') {
      query = query.eq('stage', stage)
    }

    if (search) {
      query = query.or(`name.ilike.%${search}%,email.ilike.%${search}%,phone.ilike.%${search}%`)
    }

    const { data: patients, error, count } = await query

    if (error) {
      console.error('Error fetching patients:', error)
      return NextResponse.json(
        { error: 'Failed to fetch patients' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      patients,
      total: count,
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

// POST /api/patients - Create new patient
export async function POST(request) {
  try {
    const patientData = await request.json()

    // Validate required fields
    if (!patientData.name || !patientData.phone || !patientData.surgery) {
      return NextResponse.json(
        { error: 'Name, phone, and surgery are required' },
        { status: 400 }
      )
    }

    const { data: patient, error } = await supabase
      .from('patients')
      .insert({
        name: patientData.name,
        phone: patientData.phone,
        email: patientData.email,
        country: patientData.country || 'Bangladesh',
        surgery: patientData.surgery,
        lead_source: patientData.leadSource,
        budget: patientData.budget,
        status: patientData.status || 'Initial Contact',
        stage: patientData.stage || 'initial_contact',
        initial_contact: new Date().toISOString().split('T')[0],
        latest_remarks: patientData.latestRemarks || '',
        general_remarks: patientData.generalRemarks || ''
      })
      .select()
      .single()

    if (error) {
      console.error('Error creating patient:', error)
      return NextResponse.json(
        { error: 'Failed to create patient' },
        { status: 500 }
      )
    }

    // Create default document entries
    const defaultDocuments = [
      { document_type: 'passport_copy', status: 'pending' },
      { document_type: 'blood_reports', status: 'pending' },
      { document_type: 'visa_forms', status: 'pending' },
      { document_type: 'medical_history', status: 'pending' }
    ]

    const documentsToInsert = defaultDocuments.map(doc => ({
      ...doc,
      patient_id: patient.id
    }))

    await supabase
      .from('documents')
      .insert(documentsToInsert)

    // Create default visa status
    await supabase
      .from('visa_status')
      .insert({
        patient_id: patient.id,
        status: 'not_started'
      })

    return NextResponse.json({
      patient,
      success: true,
      message: 'Patient created successfully'
    })

  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}