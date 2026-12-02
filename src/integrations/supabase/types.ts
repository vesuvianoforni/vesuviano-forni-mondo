export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      ai_knowledge_base: {
        Row: {
          category: string
          content: string
          created_at: string
          id: string
          is_active: boolean
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          content: string
          created_at?: string
          id?: string
          is_active?: boolean
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          category?: string
          content?: string
          created_at?: string
          id?: string
          is_active?: boolean
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      appointments: {
        Row: {
          appointment_date: string
          appointment_time: string
          contact_method: string
          created_at: string
          id: string
          notes: string | null
          phone_number: string
          status: string
        }
        ComputedFields: never
        Insert: {
          appointment_date: string
          appointment_time: string
          contact_method: string
          created_at?: string
          id?: string
          notes?: string | null
          phone_number: string
          status?: string
        }
        Update: {
          appointment_date?: string
          appointment_time?: string
          contact_method?: string
          created_at?: string
          id?: string
          notes?: string | null
          phone_number?: string
          status?: string
        }
        Relationships: []
      }
      blog_posts: {
        Row: {
          author: string | null
          category: string
          content_de: string
          content_en: string
          content_es: string
          content_fr: string
          content_it: string
          created_at: string
          featured_image: string | null
          id: string
          is_published: boolean
          meta_description_de: string | null
          meta_description_en: string | null
          meta_description_es: string | null
          meta_description_fr: string | null
          meta_description_it: string | null
          published_at: string | null
          slug_de: string
          slug_en: string
          slug_es: string
          slug_fr: string
          slug_it: string
          title_de: string
          title_en: string
          title_es: string
          title_fr: string
          title_it: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          category?: string
          content_de?: string
          content_en?: string
          content_es?: string
          content_fr?: string
          content_it?: string
          created_at?: string
          featured_image?: string | null
          id?: string
          is_published?: boolean
          meta_description_de?: string | null
          meta_description_en?: string | null
          meta_description_es?: string | null
          meta_description_fr?: string | null
          meta_description_it?: string | null
          published_at?: string | null
          slug_de: string
          slug_en: string
          slug_es: string
          slug_fr: string
          slug_it: string
          title_de: string
          title_en: string
          title_es: string
          title_fr: string
          title_it: string
          updated_at?: string
        }
        Update: {
          author?: string | null
          category?: string
          content_de?: string
          content_en?: string
          content_es?: string
          content_fr?: string
          content_it?: string
          created_at?: string
          featured_image?: string | null
          id?: string
          is_published?: boolean
          meta_description_de?: string | null
          meta_description_en?: string | null
          meta_description_es?: string | null
          meta_description_fr?: string | null
          meta_description_it?: string | null
          published_at?: string | null
          slug_de?: string
          slug_en?: string
          slug_es?: string
          slug_fr?: string
          slug_it?: string
          title_de?: string
          title_en?: string
          title_es?: string
          title_fr?: string
          title_it?: string
          updated_at?: string
        }
        Relationships: []
      }
      bruno_actions: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          args: NonNullable<Json>
          channel: string | null
          created_at: string
          error_code: string | null
          expires_at: string
          finished_at: string | null
          id: string
          lead_id: string | null
          message_id: string | null
          request_text: string
          requested_by: string
          requested_label: string | null
          result: NonNullable<Json>
          scheduled_at: string | null
          source: string
          started_at: string | null
          status: string
          tool_name: string
          updated_at: string
          voice_call_id: string | null
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          args?: NonNullable<Json>
          channel?: string | null
          created_at?: string
          error_code?: string | null
          expires_at?: string
          finished_at?: string | null
          id?: string
          lead_id?: string | null
          message_id?: string | null
          request_text?: string
          requested_by: string
          requested_label?: string | null
          result?: NonNullable<Json>
          scheduled_at?: string | null
          source?: string
          started_at?: string | null
          status?: string
          tool_name: string
          updated_at?: string
          voice_call_id?: string | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          args?: NonNullable<Json>
          channel?: string | null
          created_at?: string
          error_code?: string | null
          expires_at?: string
          finished_at?: string | null
          id?: string
          lead_id?: string | null
          message_id?: string | null
          request_text?: string
          requested_by?: string
          requested_label?: string | null
          result?: NonNullable<Json>
          scheduled_at?: string | null
          source?: string
          started_at?: string | null
          status?: string
          tool_name?: string
          updated_at?: string
          voice_call_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bruno_actions_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bruno_actions_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "crm_messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bruno_actions_voice_call_id_fkey"
            columns: ["voice_call_id"]
            isOneToOne: false
            referencedRelation: "bruno_voice_calls"
            referencedColumns: ["id"]
          },
        ]
      }
      bruno_automations: {
        Row: {
          enabled: boolean
          key: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          enabled?: boolean
          key: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          enabled?: boolean
          key?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      bruno_call_plans: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          call_type: string
          created_at: string
          gap_minutes: number
          id: string
          instructions: string | null
          last_error: string | null
          lease_until: string | null
          objective: string
          requested_by: string | null
          status: string
          tick_token: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          call_type?: string
          created_at?: string
          gap_minutes?: number
          id?: string
          instructions?: string | null
          last_error?: string | null
          lease_until?: string | null
          objective: string
          requested_by?: string | null
          status?: string
          tick_token?: string
          title: string
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          call_type?: string
          created_at?: string
          gap_minutes?: number
          id?: string
          instructions?: string | null
          last_error?: string | null
          lease_until?: string | null
          objective?: string
          requested_by?: string | null
          status?: string
          tick_token?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      bruno_knowledge: {
        Row: {
          category: string
          content: string
          created_at: string
          id: string
          is_active: boolean
          sort_order: number
          stages: string[]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          content: string
          created_at?: string
          id?: string
          is_active?: boolean
          sort_order?: number
          stages?: string[]
          title: string
          updated_at?: string
        }
        Update: {
          category?: string
          content?: string
          created_at?: string
          id?: string
          is_active?: boolean
          sort_order?: number
          stages?: string[]
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      bruno_voice_calls: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          call_type: string
          conversation_id: string | null
          created_at: string
          customer_timezone: string
          destination: string
          direction: string
          duration_seconds: number | null
          ended_at: string | null
          error_code: string | null
          expires_at: string
          from_number: string
          id: string
          instructions: string | null
          language: string
          lead_id: string
          objective: string
          plan_id: string | null
          plan_position: number | null
          provider_call_id: string | null
          qualification: NonNullable<Json>
          recording_path: string | null
          recording_status: string
          requested_by: string | null
          started_at: string | null
          status: string
          summary: string | null
          summary_status: string
          transcript: NonNullable<Json>
          transcript_status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          call_type?: string
          conversation_id?: string | null
          created_at?: string
          customer_timezone: string
          destination: string
          direction?: string
          duration_seconds?: number | null
          ended_at?: string | null
          error_code?: string | null
          expires_at?: string
          from_number?: string
          id?: string
          instructions?: string | null
          language?: string
          lead_id: string
          objective: string
          plan_id?: string | null
          plan_position?: number | null
          provider_call_id?: string | null
          qualification?: NonNullable<Json>
          recording_path?: string | null
          recording_status?: string
          requested_by?: string | null
          started_at?: string | null
          status?: string
          summary?: string | null
          summary_status?: string
          transcript?: NonNullable<Json>
          transcript_status?: string
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          call_type?: string
          conversation_id?: string | null
          created_at?: string
          customer_timezone?: string
          destination?: string
          direction?: string
          duration_seconds?: number | null
          ended_at?: string | null
          error_code?: string | null
          expires_at?: string
          from_number?: string
          id?: string
          instructions?: string | null
          language?: string
          lead_id?: string
          objective?: string
          plan_id?: string | null
          plan_position?: number | null
          provider_call_id?: string | null
          qualification?: NonNullable<Json>
          recording_path?: string | null
          recording_status?: string
          requested_by?: string | null
          started_at?: string | null
          status?: string
          summary?: string | null
          summary_status?: string
          transcript?: NonNullable<Json>
          transcript_status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "bruno_voice_calls_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bruno_voice_calls_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "bruno_call_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      bruno_voice_result_jobs: {
        Row: {
          attempts: number
          call_id: string
          created_at: string
          error_code: string | null
          lease_until: string | null
          next_attempt_at: string
          recording_url: string | null
          status: string
          token: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          call_id: string
          created_at?: string
          error_code?: string | null
          lease_until?: string | null
          next_attempt_at?: string
          recording_url?: string | null
          status?: string
          token?: string
          updated_at?: string
        }
        Update: {
          attempts?: number
          call_id?: string
          created_at?: string
          error_code?: string | null
          lease_until?: string | null
          next_attempt_at?: string
          recording_url?: string | null
          status?: string
          token?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "bruno_voice_result_jobs_call_id_fkey"
            columns: ["call_id"]
            isOneToOne: true
            referencedRelation: "bruno_voice_calls"
            referencedColumns: ["id"]
          },
        ]
      }
      bruno_voice_settings: {
        Row: {
          application_id: string | null
          assistant_id: string | null
          configured_at: string | null
          created_at: string
          from_number: string
          inbound_assistant_id: string | null
          inbound_configured_at: string | null
          inbound_forward_number: string
          inbound_mode: string
          key: string
          language: string
          public_key: string | null
          transfer_number: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          application_id?: string | null
          assistant_id?: string | null
          configured_at?: string | null
          created_at?: string
          from_number?: string
          inbound_assistant_id?: string | null
          inbound_configured_at?: string | null
          inbound_forward_number?: string
          inbound_mode?: string
          key?: string
          language?: string
          public_key?: string | null
          transfer_number?: string
          updated_at?: string
        }
        Update: {
          application_id?: string | null
          assistant_id?: string | null
          configured_at?: string | null
          created_at?: string
          from_number?: string
          inbound_assistant_id?: string | null
          inbound_configured_at?: string | null
          inbound_forward_number?: string
          inbound_mode?: string
          key?: string
          language?: string
          public_key?: string | null
          transfer_number?: string
          updated_at?: string
        }
        Relationships: []
      }
      bruno_welcome_jobs: {
        Row: {
          call_at: string | null
          call_id: string | null
          channel_choice: string | null
          created_at: string
          form_type: string | null
          id: string
          language: string | null
          lead_id: string
          lease_until: string | null
          message_id: string
          reason: string | null
          sent_at: string | null
          status: string
          tick_token: string
          updated_at: string
          website_lead_id: string | null
          whatsapp_line: string | null
        }
        ComputedFields: never
        Insert: {
          call_at?: string | null
          call_id?: string | null
          channel_choice?: string | null
          created_at?: string
          form_type?: string | null
          id?: string
          language?: string | null
          lead_id: string
          lease_until?: string | null
          message_id?: string
          reason?: string | null
          sent_at?: string | null
          status?: string
          tick_token?: string
          updated_at?: string
          website_lead_id?: string | null
          whatsapp_line?: string | null
        }
        Update: {
          call_at?: string | null
          call_id?: string | null
          channel_choice?: string | null
          created_at?: string
          form_type?: string | null
          id?: string
          language?: string | null
          lead_id?: string
          lease_until?: string | null
          message_id?: string
          reason?: string | null
          sent_at?: string | null
          status?: string
          tick_token?: string
          updated_at?: string
          website_lead_id?: string | null
          whatsapp_line?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bruno_welcome_jobs_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: true
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      burners: {
        Row: {
          created_at: string
          description: string | null
          id: string
          image_url: string | null
          is_active: boolean
          name: string
          price: number
          price_b: number | null
          price_c: number | null
          specifications: Json | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          name: string
          price?: number
          price_b?: number | null
          price_c?: number | null
          specifications?: Json | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          name?: string
          price?: number
          price_b?: number | null
          price_c?: number | null
          specifications?: Json | null
          updated_at?: string
        }
        Relationships: []
      }
      chat_conversations: {
        Row: {
          created_at: string
          id: string
          lang: string
          last_message_at: string
          lead_id: string | null
          message_count: number
          messages: NonNullable<Json>
          page_url: string | null
          started_at: string
          visitor_email: string | null
          visitor_id: string
          visitor_name: string | null
          visitor_phone: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          lang?: string
          last_message_at?: string
          lead_id?: string | null
          message_count?: number
          messages?: NonNullable<Json>
          page_url?: string | null
          started_at?: string
          visitor_email?: string | null
          visitor_id: string
          visitor_name?: string | null
          visitor_phone?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          lang?: string
          last_message_at?: string
          lead_id?: string | null
          message_count?: number
          messages?: NonNullable<Json>
          page_url?: string | null
          started_at?: string
          visitor_email?: string | null
          visitor_id?: string
          visitor_name?: string | null
          visitor_phone?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chat_conversations_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "website_leads"
            referencedColumns: ["id"]
          },
        ]
      }
      commercial_offer_settings: {
        Row: {
          created_at: string
          key: string
          settings: NonNullable<Json>
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          key?: string
          settings: NonNullable<Json>
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          key?: string
          settings?: NonNullable<Json>
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      commercial_offers: {
        Row: {
          amount: number
          archived: boolean
          created_at: string
          created_by: string | null
          currency: string
          customer_name: string
          document: NonNullable<Json>
          id: string
          lead_id: string | null
          number: string
          public_code: string
          public_enabled: boolean
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          archived?: boolean
          created_at?: string
          created_by?: string | null
          currency?: string
          customer_name: string
          document: NonNullable<Json>
          id?: string
          lead_id?: string | null
          number: string
          public_code?: string
          public_enabled?: boolean
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          amount?: number
          archived?: boolean
          created_at?: string
          created_by?: string | null
          currency?: string
          customer_name?: string
          document?: NonNullable<Json>
          id?: string
          lead_id?: string | null
          number?: string
          public_code?: string
          public_enabled?: boolean
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "commercial_offers_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      commercial_videos: {
        Row: {
          created_at: string
          created_by: string | null
          file_path: string
          id: string
          language: string
          notes: string | null
          public_url: string
          purpose: string
          size_bytes: number | null
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          file_path: string
          id?: string
          language?: string
          notes?: string | null
          public_url: string
          purpose?: string
          size_bytes?: number | null
          title: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          file_path?: string
          id?: string
          language?: string
          notes?: string | null
          public_url?: string
          purpose?: string
          size_bytes?: number | null
          title?: string
        }
        Relationships: []
      }
      configurator_options: {
        Row: {
          created_at: string
          description: string | null
          diameter: number | null
          id: string
          is_active: boolean
          name: string
          price: number
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          diameter?: number | null
          id?: string
          is_active?: boolean
          name: string
          price: number
          type: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          diameter?: number | null
          id?: string
          is_active?: boolean
          name?: string
          price?: number
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      configurator_ovens: {
        Row: {
          additional_images: string[] | null
          base_price_a: number
          base_price_b: number | null
          base_price_c: number | null
          coatings: Json | null
          created_at: string
          delivery_time_weeks: number
          description: string | null
          diameter: number
          electric_price_a: number | null
          electric_price_b: number | null
          electric_price_c: number | null
          fuel_type: string[]
          gas_price_a: number | null
          gas_price_b: number | null
          gas_price_c: number | null
          id: string
          image_url: string
          installation_price_a: number | null
          installation_price_b: number | null
          installation_price_c: number | null
          is_active: boolean
          model_name: string
          pizza_capacity: string
          sizes: Json | null
          updated_at: string
          video_url_360: string | null
        }
        ComputedFields: never
        Insert: {
          additional_images?: string[] | null
          base_price_a: number
          base_price_b?: number | null
          base_price_c?: number | null
          coatings?: Json | null
          created_at?: string
          delivery_time_weeks: number
          description?: string | null
          diameter: number
          electric_price_a?: number | null
          electric_price_b?: number | null
          electric_price_c?: number | null
          fuel_type: string[]
          gas_price_a?: number | null
          gas_price_b?: number | null
          gas_price_c?: number | null
          id?: string
          image_url: string
          installation_price_a?: number | null
          installation_price_b?: number | null
          installation_price_c?: number | null
          is_active?: boolean
          model_name: string
          pizza_capacity: string
          sizes?: Json | null
          updated_at?: string
          video_url_360?: string | null
        }
        Update: {
          additional_images?: string[] | null
          base_price_a?: number
          base_price_b?: number | null
          base_price_c?: number | null
          coatings?: Json | null
          created_at?: string
          delivery_time_weeks?: number
          description?: string | null
          diameter?: number
          electric_price_a?: number | null
          electric_price_b?: number | null
          electric_price_c?: number | null
          fuel_type?: string[]
          gas_price_a?: number | null
          gas_price_b?: number | null
          gas_price_c?: number | null
          id?: string
          image_url?: string
          installation_price_a?: number | null
          installation_price_b?: number | null
          installation_price_c?: number | null
          is_active?: boolean
          model_name?: string
          pizza_capacity?: string
          sizes?: Json | null
          updated_at?: string
          video_url_360?: string | null
        }
        Relationships: []
      }
      configurator_quotes: {
        Row: {
          billing_address: string | null
          company_name: string | null
          created_at: string
          customer_email: string | null
          customer_name: string | null
          customer_phone: string | null
          delivery_address: string | null
          delivery_time_weeks: number
          final_notes: string | null
          has_gas: boolean
          has_installation: boolean
          id: string
          notes: string | null
          oven_id: string | null
          payment_completed: boolean | null
          status: string
          stripe_session_id: string | null
          total_price: number
          vat_number: string | null
        }
        ComputedFields: never
        Insert: {
          billing_address?: string | null
          company_name?: string | null
          created_at?: string
          customer_email?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          delivery_address?: string | null
          delivery_time_weeks: number
          final_notes?: string | null
          has_gas?: boolean
          has_installation?: boolean
          id?: string
          notes?: string | null
          oven_id?: string | null
          payment_completed?: boolean | null
          status?: string
          stripe_session_id?: string | null
          total_price: number
          vat_number?: string | null
        }
        Update: {
          billing_address?: string | null
          company_name?: string | null
          created_at?: string
          customer_email?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          delivery_address?: string | null
          delivery_time_weeks?: number
          final_notes?: string | null
          has_gas?: boolean
          has_installation?: boolean
          id?: string
          notes?: string | null
          oven_id?: string | null
          payment_completed?: boolean | null
          status?: string
          stripe_session_id?: string | null
          total_price?: number
          vat_number?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "configurator_quotes_oven_id_fkey"
            columns: ["oven_id"]
            isOneToOne: false
            referencedRelation: "configurator_ovens"
            referencedColumns: ["id"]
          },
        ]
      }
      configurator_sessions: {
        Row: {
          created_at: string
          created_by: string | null
          customer_actions: Json | null
          customer_email: string | null
          customer_info: Json | null
          customer_name: string | null
          customer_phone: string | null
          erp_webhook_url: string | null
          expires_at: string | null
          feedback_date: string | null
          feedback_reason: string | null
          feedback_status: string | null
          id: string
          is_used: boolean
          last_opened_at: string | null
          link_sent: boolean
          pipeline_stage: string
          price_list: string
          quote_id: string | null
          sent_via_email: boolean | null
          sent_via_whatsapp: boolean | null
          status: string
          token: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          customer_actions?: Json | null
          customer_email?: string | null
          customer_info?: Json | null
          customer_name?: string | null
          customer_phone?: string | null
          erp_webhook_url?: string | null
          expires_at?: string | null
          feedback_date?: string | null
          feedback_reason?: string | null
          feedback_status?: string | null
          id?: string
          is_used?: boolean
          last_opened_at?: string | null
          link_sent?: boolean
          pipeline_stage?: string
          price_list?: string
          quote_id?: string | null
          sent_via_email?: boolean | null
          sent_via_whatsapp?: boolean | null
          status?: string
          token: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          customer_actions?: Json | null
          customer_email?: string | null
          customer_info?: Json | null
          customer_name?: string | null
          customer_phone?: string | null
          erp_webhook_url?: string | null
          expires_at?: string | null
          feedback_date?: string | null
          feedback_reason?: string | null
          feedback_status?: string | null
          id?: string
          is_used?: boolean
          last_opened_at?: string | null
          link_sent?: boolean
          pipeline_stage?: string
          price_list?: string
          quote_id?: string | null
          sent_via_email?: boolean | null
          sent_via_whatsapp?: boolean | null
          status?: string
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "configurator_sessions_quote_id_fkey"
            columns: ["quote_id"]
            isOneToOne: false
            referencedRelation: "configurator_quotes"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_field_presets: {
        Row: {
          created_at: string
          created_by: string | null
          field_key: string
          id: string
          label: string
          sort_order: number
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          field_key: string
          id?: string
          label: string
          sort_order?: number
          updated_at?: string
          value: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          field_key?: string
          id?: string
          label?: string
          sort_order?: number
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      contracts: {
        Row: {
          clauses: NonNullable<Json>
          client_address: string | null
          client_email: string | null
          client_name: string
          client_signature: string | null
          client_signature_ip: string | null
          client_signed_at: string | null
          client_vat: string | null
          created_at: string
          created_by: string | null
          currency: string
          destination: string | null
          estimated_delivery_date: string | null
          id: string
          language: string
          notes: string | null
          offer_date: string | null
          offer_number: string | null
          payment_terms: string
          pdf_url: string | null
          place_signed: string | null
          production_days: number | null
          shipping_days: number | null
          signature_token: string | null
          signed_at: string | null
          status: string
          total_amount: number | null
          updated_at: string
          variable_fields: NonNullable<Json>
          warranty_years: number
        }
        ComputedFields: never
        Insert: {
          clauses?: NonNullable<Json>
          client_address?: string | null
          client_email?: string | null
          client_name: string
          client_signature?: string | null
          client_signature_ip?: string | null
          client_signed_at?: string | null
          client_vat?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          destination?: string | null
          estimated_delivery_date?: string | null
          id?: string
          language?: string
          notes?: string | null
          offer_date?: string | null
          offer_number?: string | null
          payment_terms?: string
          pdf_url?: string | null
          place_signed?: string | null
          production_days?: number | null
          shipping_days?: number | null
          signature_token?: string | null
          signed_at?: string | null
          status?: string
          total_amount?: number | null
          updated_at?: string
          variable_fields?: NonNullable<Json>
          warranty_years?: number
        }
        Update: {
          clauses?: NonNullable<Json>
          client_address?: string | null
          client_email?: string | null
          client_name?: string
          client_signature?: string | null
          client_signature_ip?: string | null
          client_signed_at?: string | null
          client_vat?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          destination?: string | null
          estimated_delivery_date?: string | null
          id?: string
          language?: string
          notes?: string | null
          offer_date?: string | null
          offer_number?: string | null
          payment_terms?: string
          pdf_url?: string | null
          place_signed?: string | null
          production_days?: number | null
          shipping_days?: number | null
          signature_token?: string | null
          signed_at?: string | null
          status?: string
          total_amount?: number | null
          updated_at?: string
          variable_fields?: NonNullable<Json>
          warranty_years?: number
        }
        Relationships: []
      }
      crm_call_ai_state: {
        Row: {
          created_at: string
          key: string
          lease_token: string | null
          lease_until: string | null
          paused: boolean
          provider_denied: boolean
          reason: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          key?: string
          lease_token?: string | null
          lease_until?: string | null
          paused?: boolean
          provider_denied?: boolean
          reason?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          key?: string
          lease_token?: string | null
          lease_until?: string | null
          paused?: boolean
          provider_denied?: boolean
          reason?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      crm_call_audio_parts: {
        Row: {
          call_id: string
          created_at: string
          duration_seconds: number
          ordinal: number
          storage_path: string
          transcript: string | null
          updated_at: string
          uploaded: boolean
        }
        ComputedFields: never
        Insert: {
          call_id: string
          created_at?: string
          duration_seconds: number
          ordinal: number
          storage_path: string
          transcript?: string | null
          updated_at?: string
          uploaded?: boolean
        }
        Update: {
          call_id?: string
          created_at?: string
          duration_seconds?: number
          ordinal?: number
          storage_path?: string
          transcript?: string | null
          updated_at?: string
          uploaded?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "crm_call_audio_parts_call_id_fkey"
            columns: ["call_id"]
            isOneToOne: false
            referencedRelation: "crm_direct_calls"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_call_results: {
        Row: {
          attempts: number
          call_id: string
          created_at: string
          error: string | null
          lease_token: string | null
          lease_until: string | null
          next_attempt_at: string
          recording_id: string
          recording_path: string | null
          status: string
          summary: string | null
          transcript: string | null
          updated_at: string
          worker_token: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          call_id: string
          created_at?: string
          error?: string | null
          lease_token?: string | null
          lease_until?: string | null
          next_attempt_at?: string
          recording_id: string
          recording_path?: string | null
          status?: string
          summary?: string | null
          transcript?: string | null
          updated_at?: string
          worker_token?: string
        }
        Update: {
          attempts?: number
          call_id?: string
          created_at?: string
          error?: string | null
          lease_token?: string | null
          lease_until?: string | null
          next_attempt_at?: string
          recording_id?: string
          recording_path?: string | null
          status?: string
          summary?: string | null
          transcript?: string | null
          updated_at?: string
          worker_token?: string
        }
        Relationships: [
          {
            foreignKeyName: "crm_call_results_call_id_fkey"
            columns: ["call_id"]
            isOneToOne: true
            referencedRelation: "crm_direct_calls"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_direct_calls: {
        Row: {
          answered_at: string | null
          created_at: string
          credential_id: string | null
          destination: string
          ended_at: string | null
          from_number: string
          id: string
          lead_id: string
          message_id: string | null
          operator_id: string
          provider_call_id: string | null
          provider_verified_at: string | null
          recording_error: string | null
          recording_source: string
          recording_status: string
          status: string
          summary: string | null
          telnyx_control_id: string | null
          telnyx_session_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answered_at?: string | null
          created_at?: string
          credential_id?: string | null
          destination: string
          ended_at?: string | null
          from_number?: string
          id?: string
          lead_id: string
          message_id?: string | null
          operator_id: string
          provider_call_id?: string | null
          provider_verified_at?: string | null
          recording_error?: string | null
          recording_source?: string
          recording_status?: string
          status?: string
          summary?: string | null
          telnyx_control_id?: string | null
          telnyx_session_id?: string | null
          updated_at?: string
        }
        Update: {
          answered_at?: string | null
          created_at?: string
          credential_id?: string | null
          destination?: string
          ended_at?: string | null
          from_number?: string
          id?: string
          lead_id?: string
          message_id?: string | null
          operator_id?: string
          provider_call_id?: string | null
          provider_verified_at?: string | null
          recording_error?: string | null
          recording_source?: string
          recording_status?: string
          status?: string
          summary?: string | null
          telnyx_control_id?: string | null
          telnyx_session_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "crm_direct_calls_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_direct_calls_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "crm_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_inbound_calls: {
        Row: {
          answered_at: string | null
          caller_number: string
          created_at: string
          duration_seconds: number | null
          ended_at: string | null
          forward_call_id: string | null
          forward_status: string | null
          forwarded_to: string | null
          id: string
          lead_id: string | null
          provider_call_id: string
          received_number: string
          source: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answered_at?: string | null
          caller_number: string
          created_at?: string
          duration_seconds?: number | null
          ended_at?: string | null
          forward_call_id?: string | null
          forward_status?: string | null
          forwarded_to?: string | null
          id?: string
          lead_id?: string | null
          provider_call_id: string
          received_number: string
          source?: string
          status?: string
          updated_at?: string
        }
        Update: {
          answered_at?: string | null
          caller_number?: string
          created_at?: string
          duration_seconds?: number | null
          ended_at?: string | null
          forward_call_id?: string | null
          forward_status?: string | null
          forwarded_to?: string | null
          id?: string
          lead_id?: string | null
          provider_call_id?: string
          received_number?: string
          source?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "crm_inbound_calls_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_messages: {
        Row: {
          ai_generated: boolean
          body: string
          channel: string
          created_at: string
          created_by: string | null
          direction: string
          error: string | null
          external_id: string | null
          id: string
          lead_id: string
          metadata: Json | null
          sender: string
          status: string
          subject: string | null
        }
        ComputedFields: never
        Insert: {
          ai_generated?: boolean
          body: string
          channel: string
          created_at?: string
          created_by?: string | null
          direction?: string
          error?: string | null
          external_id?: string | null
          id?: string
          lead_id: string
          metadata?: Json | null
          sender?: string
          status?: string
          subject?: string | null
        }
        Update: {
          ai_generated?: boolean
          body?: string
          channel?: string
          created_at?: string
          created_by?: string | null
          direction?: string
          error?: string | null
          external_id?: string | null
          id?: string
          lead_id?: string
          metadata?: Json | null
          sender?: string
          status?: string
          subject?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "crm_messages_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      discount_tiers: {
        Row: {
          code: string
          label: string
          percentage: number
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code: string
          label: string
          percentage?: number
          sort_order?: number
          updated_at?: string
        }
        Update: {
          code?: string
          label?: string
          percentage?: number
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_folder_cursors: {
        Row: {
          created_at: string
          folder: string
          id: string
          last_uid: number
          latest_uid: number
          mailbox_id: string
          uid_validity: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          folder: string
          id?: string
          last_uid?: number
          latest_uid?: number
          mailbox_id: string
          uid_validity: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          folder?: string
          id?: string
          last_uid?: number
          latest_uid?: number
          mailbox_id?: string
          uid_validity?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_folder_cursors_mailbox_id_fkey"
            columns: ["mailbox_id"]
            isOneToOne: false
            referencedRelation: "email_mailboxes"
            referencedColumns: ["id"]
          },
        ]
      }
      email_history: {
        Row: {
          body: string
          email_type: string
          id: string
          metadata: Json | null
          sent_at: string
          sent_from: string
          sent_to: string
          session_id: string
          subject: string
        }
        ComputedFields: never
        Insert: {
          body: string
          email_type: string
          id?: string
          metadata?: Json | null
          sent_at?: string
          sent_from?: string
          sent_to: string
          session_id: string
          subject: string
        }
        Update: {
          body?: string
          email_type?: string
          id?: string
          metadata?: Json | null
          sent_at?: string
          sent_from?: string
          sent_to?: string
          session_id?: string
          subject?: string
        }
        Relationships: [
          {
            foreignKeyName: "fk_email_history_session"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "configurator_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      email_items: {
        Row: {
          attachment_names: NonNullable<Json>
          body: string
          created_at: string
          crm_message_id: string | null
          direction: string
          folder: string | null
          id: string
          imap_uid: number | null
          in_reply_to: string | null
          lead_id: string | null
          link_checked_at: string | null
          mailbox_id: string
          message_id: string | null
          message_key: string
          recipients: NonNullable<Json>
          reference_ids: NonNullable<Json>
          sender: string
          sent_at: string
          subject: string
          uid_validity: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attachment_names?: NonNullable<Json>
          body?: string
          created_at?: string
          crm_message_id?: string | null
          direction: string
          folder?: string | null
          id?: string
          imap_uid?: number | null
          in_reply_to?: string | null
          lead_id?: string | null
          link_checked_at?: string | null
          mailbox_id: string
          message_id?: string | null
          message_key: string
          recipients?: NonNullable<Json>
          reference_ids?: NonNullable<Json>
          sender: string
          sent_at: string
          subject?: string
          uid_validity?: string | null
          updated_at?: string
        }
        Update: {
          attachment_names?: NonNullable<Json>
          body?: string
          created_at?: string
          crm_message_id?: string | null
          direction?: string
          folder?: string | null
          id?: string
          imap_uid?: number | null
          in_reply_to?: string | null
          lead_id?: string | null
          link_checked_at?: string | null
          mailbox_id?: string
          message_id?: string | null
          message_key?: string
          recipients?: NonNullable<Json>
          reference_ids?: NonNullable<Json>
          sender?: string
          sent_at?: string
          subject?: string
          uid_validity?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_items_crm_message_id_fkey"
            columns: ["crm_message_id"]
            isOneToOne: false
            referencedRelation: "crm_messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_items_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_items_mailbox_id_fkey"
            columns: ["mailbox_id"]
            isOneToOne: false
            referencedRelation: "email_mailboxes"
            referencedColumns: ["id"]
          },
        ]
      }
      email_mailboxes: {
        Row: {
          address: string
          created_at: string
          enabled: boolean
          id: string
          last_error: string | null
          last_sync_at: string | null
          lease_token: string | null
          lease_until: string | null
          sent_folder: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address: string
          created_at?: string
          enabled?: boolean
          id?: string
          last_error?: string | null
          last_sync_at?: string | null
          lease_token?: string | null
          lease_until?: string | null
          sent_folder?: string | null
          updated_at?: string
        }
        Update: {
          address?: string
          created_at?: string
          enabled?: boolean
          id?: string
          last_error?: string | null
          last_sync_at?: string | null
          lease_token?: string | null
          lease_until?: string | null
          sent_folder?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      email_outbox: {
        Row: {
          append_attempted_at: string | null
          body: string
          copy_next_attempt_at: string | null
          copy_status: string
          created_at: string
          created_by: string | null
          crm_message_id: string | null
          id: string
          idempotency_key: string
          last_error: string | null
          lead_id: string
          mailbox_id: string
          message_id: string
          mime: string
          recipient: string
          rendered_html: string | null
          rendered_text: string | null
          signature_id: string | null
          signature_snapshot: Json | null
          smtp_accepted_at: string | null
          smtp_status: string
          subject: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          append_attempted_at?: string | null
          body: string
          copy_next_attempt_at?: string | null
          copy_status?: string
          created_at?: string
          created_by?: string | null
          crm_message_id?: string | null
          id?: string
          idempotency_key: string
          last_error?: string | null
          lead_id: string
          mailbox_id: string
          message_id: string
          mime: string
          recipient: string
          rendered_html?: string | null
          rendered_text?: string | null
          signature_id?: string | null
          signature_snapshot?: Json | null
          smtp_accepted_at?: string | null
          smtp_status?: string
          subject: string
          updated_at?: string
        }
        Update: {
          append_attempted_at?: string | null
          body?: string
          copy_next_attempt_at?: string | null
          copy_status?: string
          created_at?: string
          created_by?: string | null
          crm_message_id?: string | null
          id?: string
          idempotency_key?: string
          last_error?: string | null
          lead_id?: string
          mailbox_id?: string
          message_id?: string
          mime?: string
          recipient?: string
          rendered_html?: string | null
          rendered_text?: string | null
          signature_id?: string | null
          signature_snapshot?: Json | null
          smtp_accepted_at?: string | null
          smtp_status?: string
          subject?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_outbox_crm_message_id_fkey"
            columns: ["crm_message_id"]
            isOneToOne: false
            referencedRelation: "crm_messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_outbox_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_outbox_mailbox_id_fkey"
            columns: ["mailbox_id"]
            isOneToOne: false
            referencedRelation: "email_mailboxes"
            referencedColumns: ["id"]
          },
        ]
      }
      email_signatures: {
        Row: {
          address: string
          company: string
          created_at: string
          email: string
          id: string
          is_default: boolean
          mailbox_id: string
          name: string
          phone: string
          role: string
          updated_at: string
          website: string
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          address?: string
          company?: string
          created_at?: string
          email?: string
          id?: string
          is_default?: boolean
          mailbox_id: string
          name: string
          phone?: string
          role?: string
          updated_at?: string
          website?: string
          whatsapp?: string
        }
        Update: {
          address?: string
          company?: string
          created_at?: string
          email?: string
          id?: string
          is_default?: boolean
          mailbox_id?: string
          name?: string
          phone?: string
          role?: string
          updated_at?: string
          website?: string
          whatsapp?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_signatures_mailbox_id_fkey"
            columns: ["mailbox_id"]
            isOneToOne: false
            referencedRelation: "email_mailboxes"
            referencedColumns: ["id"]
          },
        ]
      }
      email_sync_runs: {
        Row: {
          created_at: string
          error_code: string | null
          finished_at: string | null
          id: string
          kind: string
          linked: number
          mailbox_id: string
          processed: number
          started_at: string | null
          status: string
          updated_at: string
          worker_token: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_code?: string | null
          finished_at?: string | null
          id?: string
          kind?: string
          linked?: number
          mailbox_id: string
          processed?: number
          started_at?: string | null
          status?: string
          updated_at?: string
          worker_token?: string
        }
        Update: {
          created_at?: string
          error_code?: string | null
          finished_at?: string | null
          id?: string
          kind?: string
          linked?: number
          mailbox_id?: string
          processed?: number
          started_at?: string | null
          status?: string
          updated_at?: string
          worker_token?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_sync_runs_mailbox_id_fkey"
            columns: ["mailbox_id"]
            isOneToOne: false
            referencedRelation: "email_mailboxes"
            referencedColumns: ["id"]
          },
        ]
      }
      leads: {
        Row: {
          archived: boolean
          assigned_to: string | null
          bruno_mode: string
          bruno_paused_until: string | null
          city: string | null
          company_name: string | null
          contact_name: string | null
          country: string | null
          created_at: string
          customer_type: string
          discount_override: number | null
          email: string | null
          id: string
          next_activity_assigned_to: string | null
          next_activity_date: string | null
          next_activity_notes: string | null
          next_activity_type: string | null
          notes: string | null
          phone: string | null
          pipeline: string
          priority: string | null
          qualification: NonNullable<Json>
          source: string | null
          status: string
          updated_at: string
          value: number | null
          website_lead_id: string | null
        }
        ComputedFields: never
        Insert: {
          archived?: boolean
          assigned_to?: string | null
          bruno_mode?: string
          bruno_paused_until?: string | null
          city?: string | null
          company_name?: string | null
          contact_name?: string | null
          country?: string | null
          created_at?: string
          customer_type?: string
          discount_override?: number | null
          email?: string | null
          id?: string
          next_activity_assigned_to?: string | null
          next_activity_date?: string | null
          next_activity_notes?: string | null
          next_activity_type?: string | null
          notes?: string | null
          phone?: string | null
          pipeline?: string
          priority?: string | null
          qualification?: NonNullable<Json>
          source?: string | null
          status?: string
          updated_at?: string
          value?: number | null
          website_lead_id?: string | null
        }
        Update: {
          archived?: boolean
          assigned_to?: string | null
          bruno_mode?: string
          bruno_paused_until?: string | null
          city?: string | null
          company_name?: string | null
          contact_name?: string | null
          country?: string | null
          created_at?: string
          customer_type?: string
          discount_override?: number | null
          email?: string | null
          id?: string
          next_activity_assigned_to?: string | null
          next_activity_date?: string | null
          next_activity_notes?: string | null
          next_activity_type?: string | null
          notes?: string | null
          phone?: string | null
          pipeline?: string
          priority?: string | null
          qualification?: NonNullable<Json>
          source?: string | null
          status?: string
          updated_at?: string
          value?: number | null
          website_lead_id?: string | null
        }
        Relationships: []
      }
      marketing_agent_runs: {
        Row: {
          campaign_id: string | null
          created_at: string
          error: string | null
          finished_at: string | null
          id: string
          lease_until: string | null
          period_key: string
          started_at: string | null
          status: string
          worker_token: string
        }
        ComputedFields: never
        Insert: {
          campaign_id?: string | null
          created_at?: string
          error?: string | null
          finished_at?: string | null
          id?: string
          lease_until?: string | null
          period_key: string
          started_at?: string | null
          status?: string
          worker_token?: string
        }
        Update: {
          campaign_id?: string | null
          created_at?: string
          error?: string | null
          finished_at?: string | null
          id?: string
          lease_until?: string | null
          period_key?: string
          started_at?: string | null
          status?: string
          worker_token?: string
        }
        Relationships: [
          {
            foreignKeyName: "marketing_agent_runs_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "newsletter_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      marketing_occasions: {
        Row: {
          code: string
          created_at: string
          day: number
          enabled: boolean
          month: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          day: number
          enabled?: boolean
          month: number
          title: string
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          day?: number
          enabled?: boolean
          month?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      newsletter_ai_state: {
        Row: {
          created_at: string
          key: string
          reason: string
          status: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          key: string
          reason: string
          status: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          key?: string
          reason?: string
          status?: number
          updated_at?: string
        }
        Relationships: []
      }
      newsletter_campaigns: {
        Row: {
          audience: NonNullable<Json>
          author: string
          body: string
          created_at: string
          created_by: string | null
          cta_label: string | null
          cta_url: string | null
          editorial_theme: string | null
          extra_images: NonNullable<Json>
          failed_count: number
          id: string
          image_url: string | null
          language: string
          last_error: string | null
          news_sources: NonNullable<Json>
          period_key: string | null
          preheader: string
          prompt: string | null
          recipients_count: number
          sent_at: string | null
          sent_count: number
          status: string
          subject: string
          title: string
          translation_source: string | null
          translations: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audience?: NonNullable<Json>
          author?: string
          body?: string
          created_at?: string
          created_by?: string | null
          cta_label?: string | null
          cta_url?: string | null
          editorial_theme?: string | null
          extra_images?: NonNullable<Json>
          failed_count?: number
          id?: string
          image_url?: string | null
          language?: string
          last_error?: string | null
          news_sources?: NonNullable<Json>
          period_key?: string | null
          preheader?: string
          prompt?: string | null
          recipients_count?: number
          sent_at?: string | null
          sent_count?: number
          status?: string
          subject?: string
          title?: string
          translation_source?: string | null
          translations?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          audience?: NonNullable<Json>
          author?: string
          body?: string
          created_at?: string
          created_by?: string | null
          cta_label?: string | null
          cta_url?: string | null
          editorial_theme?: string | null
          extra_images?: NonNullable<Json>
          failed_count?: number
          id?: string
          image_url?: string | null
          language?: string
          last_error?: string | null
          news_sources?: NonNullable<Json>
          period_key?: string | null
          preheader?: string
          prompt?: string | null
          recipients_count?: number
          sent_at?: string | null
          sent_count?: number
          status?: string
          subject?: string
          title?: string
          translation_source?: string | null
          translations?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      newsletter_recipients: {
        Row: {
          campaign_id: string
          created_at: string
          email: string
          error: string | null
          id: string
          language: string
          lead_id: string | null
          recipient_name: string | null
          resend_id: string | null
          sent_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string
          email: string
          error?: string | null
          id?: string
          language?: string
          lead_id?: string | null
          recipient_name?: string | null
          resend_id?: string | null
          sent_at?: string | null
          status?: string
        }
        Update: {
          campaign_id?: string
          created_at?: string
          email?: string
          error?: string | null
          id?: string
          language?: string
          lead_id?: string | null
          recipient_name?: string | null
          resend_id?: string | null
          sent_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "newsletter_recipients_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "newsletter_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "newsletter_recipients_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      newsletter_unsubscribes: {
        Row: {
          created_at: string
          email: string
          reason: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          reason?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          reason?: string | null
        }
        Relationships: []
      }
      operating_expenses: {
        Row: {
          amount: number
          category: string
          created_at: string
          created_by: string | null
          currency: string
          description: string | null
          expense_date: string
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          category?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          description?: string | null
          expense_date?: string
          id?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          description?: string | null
          expense_date?: string
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      order_cost_entries: {
        Row: {
          amount: number
          category: string
          created_at: string
          created_by: string | null
          currency: string
          description: string | null
          id: string
          order_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          category?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          description?: string | null
          id?: string
          order_id: string
          updated_at?: string
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          description?: string | null
          id?: string
          order_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_cost_entries_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      order_items: {
        Row: {
          burner_id: string | null
          coating: string | null
          created_at: string
          description: string | null
          diameter: number | null
          fuel_type: string | null
          id: string
          image_url: string | null
          item_type: string
          line_total: number
          model_name: string | null
          order_id: string
          oven_id: string | null
          quantity: number
          sort_order: number
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          burner_id?: string | null
          coating?: string | null
          created_at?: string
          description?: string | null
          diameter?: number | null
          fuel_type?: string | null
          id?: string
          image_url?: string | null
          item_type?: string
          line_total?: number
          model_name?: string | null
          order_id: string
          oven_id?: string | null
          quantity?: number
          sort_order?: number
          unit_price?: number
        }
        Update: {
          burner_id?: string | null
          coating?: string | null
          created_at?: string
          description?: string | null
          diameter?: number | null
          fuel_type?: string | null
          id?: string
          image_url?: string | null
          item_type?: string
          line_total?: number
          model_name?: string | null
          order_id?: string
          oven_id?: string | null
          quantity?: number
          sort_order?: number
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_items_burner_id_fkey"
            columns: ["burner_id"]
            isOneToOne: false
            referencedRelation: "burners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_oven_id_fkey"
            columns: ["oven_id"]
            isOneToOne: false
            referencedRelation: "configurator_ovens"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          balance_due: number
          billing_address: string | null
          carrier: string | null
          company_name: string | null
          created_at: string
          created_by: string | null
          customer_email: string | null
          customer_name: string | null
          customer_phone: string | null
          delivered_at: string | null
          delivery_address: string | null
          deposit_paid: number
          estimated_delivery: string | null
          id: string
          invoice_date: string | null
          invoice_number: string | null
          notes: string | null
          order_number: string
          payment_status: string
          proforma_id: string | null
          shipped_at: string | null
          status: string
          total_amount: number
          tracking_number: string | null
          updated_at: string
          vat_number: string | null
        }
        ComputedFields: never
        Insert: {
          balance_due?: number
          billing_address?: string | null
          carrier?: string | null
          company_name?: string | null
          created_at?: string
          created_by?: string | null
          customer_email?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          delivered_at?: string | null
          delivery_address?: string | null
          deposit_paid?: number
          estimated_delivery?: string | null
          id?: string
          invoice_date?: string | null
          invoice_number?: string | null
          notes?: string | null
          order_number?: string
          payment_status?: string
          proforma_id?: string | null
          shipped_at?: string | null
          status?: string
          total_amount?: number
          tracking_number?: string | null
          updated_at?: string
          vat_number?: string | null
        }
        Update: {
          balance_due?: number
          billing_address?: string | null
          carrier?: string | null
          company_name?: string | null
          created_at?: string
          created_by?: string | null
          customer_email?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          delivered_at?: string | null
          delivery_address?: string | null
          deposit_paid?: number
          estimated_delivery?: string | null
          id?: string
          invoice_date?: string | null
          invoice_number?: string | null
          notes?: string | null
          order_number?: string
          payment_status?: string
          proforma_id?: string | null
          shipped_at?: string | null
          status?: string
          total_amount?: number
          tracking_number?: string | null
          updated_at?: string
          vat_number?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "orders_proforma_id_fkey"
            columns: ["proforma_id"]
            isOneToOne: false
            referencedRelation: "proformas"
            referencedColumns: ["id"]
          },
        ]
      }
      outreach_agent_config: {
        Row: {
          ai_reason: string | null
          ai_status: number | null
          created_at: string
          instructions: string
          key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ai_reason?: string | null
          ai_status?: number | null
          created_at?: string
          instructions?: string
          key?: string
          updated_at?: string
        }
        Update: {
          ai_reason?: string | null
          ai_status?: number | null
          created_at?: string
          instructions?: string
          key?: string
          updated_at?: string
        }
        Relationships: []
      }
      outreach_autopilot: {
        Row: {
          auto_paused_reason: string | null
          countries: string[]
          daily_organization_goal: number
          enabled: boolean
          key: string
          last_planned_on: string | null
          last_result: NonNullable<Json>
          last_tick_at: string | null
          lease_until: string | null
          owner_id: string | null
          territory_cursor: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auto_paused_reason?: string | null
          countries?: string[]
          daily_organization_goal?: number
          enabled?: boolean
          key?: string
          last_planned_on?: string | null
          last_result?: NonNullable<Json>
          last_tick_at?: string | null
          lease_until?: string | null
          owner_id?: string | null
          territory_cursor?: number
          updated_at?: string
        }
        Update: {
          auto_paused_reason?: string | null
          countries?: string[]
          daily_organization_goal?: number
          enabled?: boolean
          key?: string
          last_planned_on?: string | null
          last_result?: NonNullable<Json>
          last_tick_at?: string | null
          lease_until?: string | null
          owner_id?: string | null
          territory_cursor?: number
          updated_at?: string
        }
        Relationships: []
      }
      outreach_chat_threads: {
        Row: {
          archived_at: string | null
          created_at: string
          id: string
          messages: NonNullable<Json>
          status: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          created_at?: string
          id: string
          messages?: NonNullable<Json>
          status?: string
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          archived_at?: string | null
          created_at?: string
          id?: string
          messages?: NonNullable<Json>
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      outreach_inbox: {
        Row: {
          body: string
          category: string
          created_at: string
          id: string
          message_id: string | null
          physical_key: string
          prospect_id: string | null
          received_at: string
          sender: string
          subject: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body: string
          category: string
          created_at?: string
          id?: string
          message_id?: string | null
          physical_key: string
          prospect_id?: string | null
          received_at: string
          sender: string
          subject: string
          updated_at?: string
        }
        Update: {
          body?: string
          category?: string
          created_at?: string
          id?: string
          message_id?: string | null
          physical_key?: string
          prospect_id?: string | null
          received_at?: string
          sender?: string
          subject?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "outreach_inbox_prospect_id_fkey"
            columns: ["prospect_id"]
            isOneToOne: false
            referencedRelation: "outreach_prospects"
            referencedColumns: ["id"]
          },
        ]
      }
      outreach_knowledge: {
        Row: {
          active: boolean
          content: string
          created_at: string
          id: string
          source_url: string | null
          title: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          content: string
          created_at?: string
          id?: string
          source_url?: string | null
          title: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          active?: boolean
          content?: string
          created_at?: string
          id?: string
          source_url?: string | null
          title?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      outreach_messages: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          body: string | null
          created_at: string
          direction: string
          error: string | null
          html: string | null
          id: string
          message_id: string | null
          prospect_id: string
          scheduled_at: string | null
          sent_at: string | null
          sources: NonNullable<Json>
          status: string
          step: number
          subject: string | null
          template_key: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          body?: string | null
          created_at?: string
          direction?: string
          error?: string | null
          html?: string | null
          id?: string
          message_id?: string | null
          prospect_id: string
          scheduled_at?: string | null
          sent_at?: string | null
          sources?: NonNullable<Json>
          status?: string
          step: number
          subject?: string | null
          template_key?: string | null
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          body?: string | null
          created_at?: string
          direction?: string
          error?: string | null
          html?: string | null
          id?: string
          message_id?: string | null
          prospect_id?: string
          scheduled_at?: string | null
          sent_at?: string | null
          sources?: NonNullable<Json>
          status?: string
          step?: number
          subject?: string | null
          template_key?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "outreach_messages_prospect_id_fkey"
            columns: ["prospect_id"]
            isOneToOne: false
            referencedRelation: "outreach_prospects"
            referencedColumns: ["id"]
          },
        ]
      }
      outreach_outbox: {
        Row: {
          accepted_at: string | null
          append_attempted_at: string | null
          attempted_at: string | null
          copy_status: string
          created_at: string
          id: string
          last_error: string | null
          message_id: string
          mime: string | null
          outreach_message_id: string
          prospect_id: string
          recipient: string
          rendered_html: string
          rendered_text: string
          sent_folder: string | null
          smtp_status: string
          subject: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          append_attempted_at?: string | null
          attempted_at?: string | null
          copy_status?: string
          created_at?: string
          id?: string
          last_error?: string | null
          message_id: string
          mime?: string | null
          outreach_message_id: string
          prospect_id: string
          recipient: string
          rendered_html: string
          rendered_text: string
          sent_folder?: string | null
          smtp_status?: string
          subject: string
          updated_at?: string
        }
        Update: {
          accepted_at?: string | null
          append_attempted_at?: string | null
          attempted_at?: string | null
          copy_status?: string
          created_at?: string
          id?: string
          last_error?: string | null
          message_id?: string
          mime?: string | null
          outreach_message_id?: string
          prospect_id?: string
          recipient?: string
          rendered_html?: string
          rendered_text?: string
          sent_folder?: string | null
          smtp_status?: string
          subject?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "outreach_outbox_outreach_message_id_fkey"
            columns: ["outreach_message_id"]
            isOneToOne: true
            referencedRelation: "outreach_messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "outreach_outbox_prospect_id_fkey"
            columns: ["prospect_id"]
            isOneToOne: false
            referencedRelation: "outreach_prospects"
            referencedColumns: ["id"]
          },
        ]
      }
      outreach_prospects: {
        Row: {
          city: string | null
          contact_name: string | null
          country: string
          created_at: string
          domain: string | null
          eligibility_checked_at: string | null
          eligibility_checked_by: string | null
          eligibility_note: string | null
          email: string | null
          error: string | null
          evidence: NonNullable<Json>
          id: string
          kind: string
          last_sent_at: string | null
          lead_id: string | null
          name: string
          next_send_at: string | null
          personalization: string | null
          phone: string | null
          qualification_reason: string | null
          qualified: boolean
          recipient_eligibility: string
          replied_at: string | null
          source: string
          source_url: string | null
          status: string
          step: number
          summary: string | null
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          contact_name?: string | null
          country: string
          created_at?: string
          domain?: string | null
          eligibility_checked_at?: string | null
          eligibility_checked_by?: string | null
          eligibility_note?: string | null
          email?: string | null
          error?: string | null
          evidence?: NonNullable<Json>
          id?: string
          kind?: string
          last_sent_at?: string | null
          lead_id?: string | null
          name: string
          next_send_at?: string | null
          personalization?: string | null
          phone?: string | null
          qualification_reason?: string | null
          qualified?: boolean
          recipient_eligibility?: string
          replied_at?: string | null
          source?: string
          source_url?: string | null
          status?: string
          step?: number
          summary?: string | null
          updated_at?: string
          website?: string | null
        }
        Update: {
          city?: string | null
          contact_name?: string | null
          country?: string
          created_at?: string
          domain?: string | null
          eligibility_checked_at?: string | null
          eligibility_checked_by?: string | null
          eligibility_note?: string | null
          email?: string | null
          error?: string | null
          evidence?: NonNullable<Json>
          id?: string
          kind?: string
          last_sent_at?: string | null
          lead_id?: string | null
          name?: string
          next_send_at?: string | null
          personalization?: string | null
          phone?: string | null
          qualification_reason?: string | null
          qualified?: boolean
          recipient_eligibility?: string
          replied_at?: string | null
          source?: string
          source_url?: string | null
          status?: string
          step?: number
          summary?: string | null
          updated_at?: string
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "outreach_prospects_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      outreach_research_jobs: {
        Row: {
          callback_claimed: boolean
          created_at: string
          error: string | null
          id: string
          input: NonNullable<Json>
          kind: string
          lease_until: string | null
          not_before: string
          ordinal: number
          plan_id: string
          result: Json | null
          status: string
          updated_at: string
          worker_token: string
        }
        ComputedFields: never
        Insert: {
          callback_claimed?: boolean
          created_at?: string
          error?: string | null
          id?: string
          input: NonNullable<Json>
          kind: string
          lease_until?: string | null
          not_before?: string
          ordinal: number
          plan_id: string
          result?: Json | null
          status?: string
          updated_at?: string
          worker_token?: string
        }
        Update: {
          callback_claimed?: boolean
          created_at?: string
          error?: string | null
          id?: string
          input?: NonNullable<Json>
          kind?: string
          lease_until?: string | null
          not_before?: string
          ordinal?: number
          plan_id?: string
          result?: Json | null
          status?: string
          updated_at?: string
          worker_token?: string
        }
        Relationships: [
          {
            foreignKeyName: "outreach_research_jobs_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "outreach_research_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      outreach_research_plans: {
        Row: {
          analysis: NonNullable<Json>
          approved_at: string | null
          approved_by: string | null
          created_at: string
          created_by: string
          discovered: number
          error: string | null
          examined: number
          finished_at: string | null
          id: string
          proposal: NonNullable<Json>
          request: string
          skipped: number
          started_at: string | null
          status: string
          thread_id: string
          updated_at: string
          verification_attempts: number
          verified: number
        }
        ComputedFields: never
        Insert: {
          analysis?: NonNullable<Json>
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          created_by: string
          discovered?: number
          error?: string | null
          examined?: number
          finished_at?: string | null
          id?: string
          proposal: NonNullable<Json>
          request: string
          skipped?: number
          started_at?: string | null
          status?: string
          thread_id: string
          updated_at?: string
          verification_attempts?: number
          verified?: number
        }
        Update: {
          analysis?: NonNullable<Json>
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          created_by?: string
          discovered?: number
          error?: string | null
          examined?: number
          finished_at?: string | null
          id?: string
          proposal?: NonNullable<Json>
          request?: string
          skipped?: number
          started_at?: string | null
          status?: string
          thread_id?: string
          updated_at?: string
          verification_attempts?: number
          verified?: number
        }
        Relationships: []
      }
      outreach_runs: {
        Row: {
          actor_run_id: string | null
          created_at: string
          created_by: string | null
          dataset_id: string | null
          error: string | null
          finished_at: string | null
          found: number
          id: string
          input: NonNullable<Json>
          kind: string
          lease_until: string
          result: NonNullable<Json>
          sent: number
          status: string
        }
        ComputedFields: never
        Insert: {
          actor_run_id?: string | null
          created_at?: string
          created_by?: string | null
          dataset_id?: string | null
          error?: string | null
          finished_at?: string | null
          found?: number
          id?: string
          input?: NonNullable<Json>
          kind: string
          lease_until?: string
          result?: NonNullable<Json>
          sent?: number
          status?: string
        }
        Update: {
          actor_run_id?: string | null
          created_at?: string
          created_by?: string | null
          dataset_id?: string | null
          error?: string | null
          finished_at?: string | null
          found?: number
          id?: string
          input?: NonNullable<Json>
          kind?: string
          lease_until?: string
          result?: NonNullable<Json>
          sent?: number
          status?: string
        }
        Relationships: []
      }
      outreach_settings: {
        Row: {
          cities: NonNullable<Json>
          daily_limit: number
          inbox_cursor: number
          inbox_validity: string | null
          key: string
          lease_token: string | null
          lease_until: string | null
          markets: string[]
          min_interval_seconds: number
          next_delivery_at: string | null
          pause_reason: string | null
          paused: boolean
          preflight: NonNullable<Json>
          provider_approval_reference: string | null
          provider_verified_at: string | null
          send_markets: string[]
          sender_email: string | null
          timezone: string
          updated_at: string
          weekdays: number[]
          window_end: number
          window_start: number
        }
        ComputedFields: never
        Insert: {
          cities?: NonNullable<Json>
          daily_limit?: number
          inbox_cursor?: number
          inbox_validity?: string | null
          key?: string
          lease_token?: string | null
          lease_until?: string | null
          markets?: string[]
          min_interval_seconds?: number
          next_delivery_at?: string | null
          pause_reason?: string | null
          paused?: boolean
          preflight?: NonNullable<Json>
          provider_approval_reference?: string | null
          provider_verified_at?: string | null
          send_markets?: string[]
          sender_email?: string | null
          timezone?: string
          updated_at?: string
          weekdays?: number[]
          window_end?: number
          window_start?: number
        }
        Update: {
          cities?: NonNullable<Json>
          daily_limit?: number
          inbox_cursor?: number
          inbox_validity?: string | null
          key?: string
          lease_token?: string | null
          lease_until?: string | null
          markets?: string[]
          min_interval_seconds?: number
          next_delivery_at?: string | null
          pause_reason?: string | null
          paused?: boolean
          preflight?: NonNullable<Json>
          provider_approval_reference?: string | null
          provider_verified_at?: string | null
          send_markets?: string[]
          sender_email?: string | null
          timezone?: string
          updated_at?: string
          weekdays?: number[]
          window_end?: number
          window_start?: number
        }
        Relationships: []
      }
      outreach_suppressions: {
        Row: {
          created_at: string
          reason: string
          value: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          reason: string
          value: string
        }
        Update: {
          created_at?: string
          reason?: string
          value?: string
        }
        Relationships: []
      }
      outreach_templates: {
        Row: {
          active: boolean
          body: string
          created_at: string
          key: string
          kind: string
          language: string
          step: number
          subject: string
          title: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          body: string
          created_at?: string
          key: string
          kind: string
          language: string
          step: number
          subject: string
          title: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          active?: boolean
          body?: string
          created_at?: string
          key?: string
          kind?: string
          language?: string
          step?: number
          subject?: string
          title?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      ovens: {
        Row: {
          category: string
          coating_type: string | null
          created_at: string
          description: string | null
          fuel_type: string | null
          id: string
          image_url: string
          name: string
          specifications: Json | null
          subcategory: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category: string
          coating_type?: string | null
          created_at?: string
          description?: string | null
          fuel_type?: string | null
          id?: string
          image_url: string
          name: string
          specifications?: Json | null
          subcategory?: string | null
          updated_at?: string
        }
        Update: {
          category?: string
          coating_type?: string | null
          created_at?: string
          description?: string | null
          fuel_type?: string | null
          id?: string
          image_url?: string
          name?: string
          specifications?: Json | null
          subcategory?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      price_lists: {
        Row: {
          created_at: string
          id: string
          notes: string | null
          status: string
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          notes?: string | null
          status?: string
          updated_at?: string
          year: number
        }
        Update: {
          created_at?: string
          id?: string
          notes?: string | null
          status?: string
          updated_at?: string
          year?: number
        }
        Relationships: []
      }
      product_asset_links: {
        Row: {
          asset_id: string
          created_at: string
          product_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          asset_id: string
          created_at?: string
          product_id: string
          updated_at?: string
        }
        Update: {
          asset_id?: string
          created_at?: string
          product_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_asset_links_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "product_assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_asset_links_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_assets: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          kind: string
          language: string | null
          product_id: string | null
          sort_order: number
          storage_path: string | null
          tags: string[]
          title: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          kind?: string
          language?: string | null
          product_id?: string | null
          sort_order?: number
          storage_path?: string | null
          tags?: string[]
          title: string
          url: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          kind?: string
          language?: string | null
          product_id?: string | null
          sort_order?: number
          storage_path?: string | null
          tags?: string[]
          title?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_assets_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_costs: {
        Row: {
          cost: number | null
          created_at: string
          currency: string
          product_id: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          cost?: number | null
          created_at?: string
          currency?: string
          product_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          cost?: number | null
          created_at?: string
          currency?: string
          product_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "product_costs_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: true
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_prices: {
        Row: {
          amount: number | null
          created_at: string
          currency: string
          id: string
          market: string
          price_list_id: string
          product_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          created_at?: string
          currency?: string
          id?: string
          market: string
          price_list_id: string
          product_id: string
          updated_at?: string
        }
        Update: {
          amount?: number | null
          created_at?: string
          currency?: string
          id?: string
          market?: string
          price_list_id?: string
          product_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_prices_price_list_id_fkey"
            columns: ["price_list_id"]
            isOneToOne: false
            referencedRelation: "price_lists"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_prices_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          burner_id: string | null
          category: string
          coating: string | null
          component: string | null
          cost: number | null
          cost_currency: string
          created_at: string
          description: string | null
          id: string
          image_url: string | null
          is_active: boolean
          name: string
          oven_id: string | null
          size_label: string | null
          sort_order: number
          source_key: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          burner_id?: string | null
          category?: string
          coating?: string | null
          component?: string | null
          cost?: number | null
          cost_currency?: string
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          name: string
          oven_id?: string | null
          size_label?: string | null
          sort_order?: number
          source_key?: string | null
          updated_at?: string
        }
        Update: {
          burner_id?: string | null
          category?: string
          coating?: string | null
          component?: string | null
          cost?: number | null
          cost_currency?: string
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          name?: string
          oven_id?: string | null
          size_label?: string | null
          sort_order?: number
          source_key?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "products_burner_id_fkey"
            columns: ["burner_id"]
            isOneToOne: false
            referencedRelation: "burners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_oven_id_fkey"
            columns: ["oven_id"]
            isOneToOne: false
            referencedRelation: "configurator_ovens"
            referencedColumns: ["id"]
          },
        ]
      }
      proforma_items: {
        Row: {
          ai_render_url: string | null
          burner_id: string | null
          coating: string | null
          created_at: string
          custom_description: string | null
          custom_name: string | null
          diameter: number | null
          fuel_type: string | null
          id: string
          image_url: string | null
          item_type: string
          line_total: number
          model_name: string | null
          oven_id: string | null
          proforma_id: string
          quantity: number
          sort_order: number
          specifications: Json | null
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          ai_render_url?: string | null
          burner_id?: string | null
          coating?: string | null
          created_at?: string
          custom_description?: string | null
          custom_name?: string | null
          diameter?: number | null
          fuel_type?: string | null
          id?: string
          image_url?: string | null
          item_type?: string
          line_total?: number
          model_name?: string | null
          oven_id?: string | null
          proforma_id: string
          quantity?: number
          sort_order?: number
          specifications?: Json | null
          unit_price?: number
        }
        Update: {
          ai_render_url?: string | null
          burner_id?: string | null
          coating?: string | null
          created_at?: string
          custom_description?: string | null
          custom_name?: string | null
          diameter?: number | null
          fuel_type?: string | null
          id?: string
          image_url?: string | null
          item_type?: string
          line_total?: number
          model_name?: string | null
          oven_id?: string | null
          proforma_id?: string
          quantity?: number
          sort_order?: number
          specifications?: Json | null
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "proforma_items_burner_id_fkey"
            columns: ["burner_id"]
            isOneToOne: false
            referencedRelation: "burners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proforma_items_oven_id_fkey"
            columns: ["oven_id"]
            isOneToOne: false
            referencedRelation: "configurator_ovens"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proforma_items_proforma_id_fkey"
            columns: ["proforma_id"]
            isOneToOne: false
            referencedRelation: "proformas"
            referencedColumns: ["id"]
          },
        ]
      }
      proformas: {
        Row: {
          bank_account: string
          billing_address: string | null
          company_name: string | null
          created_at: string
          created_by: string | null
          currency: string
          customer_email: string | null
          customer_name: string | null
          customer_phone: string | null
          delivery_days: number | null
          deposit_amount: number
          deposit_percentage: number
          discount_amount: number | null
          discount_percentage: number | null
          id: string
          language: string
          notes: string | null
          payment_completed_at: string | null
          payment_option: string
          payment_status: string
          price_list: string
          proforma_number: string | null
          status: string
          stripe_session_id: string | null
          token: string
          total_price: number
          updated_at: string
          valid_until: string | null
          vat_number: string | null
        }
        ComputedFields: never
        Insert: {
          bank_account?: string
          billing_address?: string | null
          company_name?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          customer_email?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          delivery_days?: number | null
          deposit_amount?: number
          deposit_percentage?: number
          discount_amount?: number | null
          discount_percentage?: number | null
          id?: string
          language?: string
          notes?: string | null
          payment_completed_at?: string | null
          payment_option?: string
          payment_status?: string
          price_list?: string
          proforma_number?: string | null
          status?: string
          stripe_session_id?: string | null
          token?: string
          total_price?: number
          updated_at?: string
          valid_until?: string | null
          vat_number?: string | null
        }
        Update: {
          bank_account?: string
          billing_address?: string | null
          company_name?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          customer_email?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          delivery_days?: number | null
          deposit_amount?: number
          deposit_percentage?: number
          discount_amount?: number | null
          discount_percentage?: number | null
          id?: string
          language?: string
          notes?: string | null
          payment_completed_at?: string | null
          payment_option?: string
          payment_status?: string
          price_list?: string
          proforma_number?: string | null
          status?: string
          stripe_session_id?: string | null
          token?: string
          total_price?: number
          updated_at?: string
          valid_until?: string | null
          vat_number?: string | null
        }
        Relationships: []
      }
      ready_to_ship_followups: {
        Row: {
          created_at: string
          customer_name: string
          due_at: string
          email: string
          error: string | null
          external_id: string | null
          id: string
          language: string
          model_name: string
          phone: string
          proforma_id: string | null
          sent_at: string | null
          status: string
          updated_at: string
          website_lead_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_name: string
          due_at: string
          email: string
          error?: string | null
          external_id?: string | null
          id?: string
          language?: string
          model_name: string
          phone: string
          proforma_id?: string | null
          sent_at?: string | null
          status?: string
          updated_at?: string
          website_lead_id?: string | null
        }
        Update: {
          created_at?: string
          customer_name?: string
          due_at?: string
          email?: string
          error?: string | null
          external_id?: string | null
          id?: string
          language?: string
          model_name?: string
          phone?: string
          proforma_id?: string | null
          sent_at?: string | null
          status?: string
          updated_at?: string
          website_lead_id?: string | null
        }
        Relationships: []
      }
      ready_to_ship_ovens: {
        Row: {
          coating: string | null
          created_at: string
          custom_title: string | null
          delivery_description: string | null
          delivery_price: number | null
          description: string | null
          diameter: number
          fuel_type: string | null
          id: string
          images: string[] | null
          is_sold: boolean
          list_price: number
          model_name: string
          oven_id: string | null
          sale_price: number | null
          sold_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          coating?: string | null
          created_at?: string
          custom_title?: string | null
          delivery_description?: string | null
          delivery_price?: number | null
          description?: string | null
          diameter: number
          fuel_type?: string | null
          id?: string
          images?: string[] | null
          is_sold?: boolean
          list_price?: number
          model_name: string
          oven_id?: string | null
          sale_price?: number | null
          sold_at?: string | null
          updated_at?: string
        }
        Update: {
          coating?: string | null
          created_at?: string
          custom_title?: string | null
          delivery_description?: string | null
          delivery_price?: number | null
          description?: string | null
          diameter?: number
          fuel_type?: string | null
          id?: string
          images?: string[] | null
          is_sold?: boolean
          list_price?: number
          model_name?: string
          oven_id?: string | null
          sale_price?: number | null
          sold_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ready_to_ship_ovens_oven_id_fkey"
            columns: ["oven_id"]
            isOneToOne: false
            referencedRelation: "configurator_ovens"
            referencedColumns: ["id"]
          },
        ]
      }
      telegram_bruno_messages: {
        Row: {
          chat_id: number
          content: string
          created_at: string
          id: number
          role: string
        }
        ComputedFields: never
        Insert: {
          chat_id: number
          content: string
          created_at?: string
          id?: number
          role: string
        }
        Update: {
          chat_id?: number
          content?: string
          created_at?: string
          id?: number
          role?: string
        }
        Relationships: []
      }
      telegram_links: {
        Row: {
          chat_id: number | null
          code_expires_at: string | null
          created_at: string
          link_code: string | null
          linked_at: string | null
          telegram_username: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          chat_id?: number | null
          code_expires_at?: string | null
          created_at?: string
          link_code?: string | null
          linked_at?: string | null
          telegram_username?: string | null
          user_id: string
        }
        Update: {
          chat_id?: number | null
          code_expires_at?: string | null
          created_at?: string
          link_code?: string | null
          linked_at?: string | null
          telegram_username?: string | null
          user_id?: string
        }
        Relationships: []
      }
      telegram_notifications: {
        Row: {
          body: string | null
          created_at: string
          direct_call_id: string | null
          handled_at: string | null
          handled_by: string | null
          id: number
          kind: string
          lead_id: string | null
          message_id: string | null
          reminded_at: string | null
          sent_at: string | null
          snoozed_until: string | null
          tg_messages: NonNullable<Json>
          token: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          direct_call_id?: string | null
          handled_at?: string | null
          handled_by?: string | null
          id?: number
          kind: string
          lead_id?: string | null
          message_id?: string | null
          reminded_at?: string | null
          sent_at?: string | null
          snoozed_until?: string | null
          tg_messages?: NonNullable<Json>
          token?: string
        }
        Update: {
          body?: string | null
          created_at?: string
          direct_call_id?: string | null
          handled_at?: string | null
          handled_by?: string | null
          id?: number
          kind?: string
          lead_id?: string | null
          message_id?: string | null
          reminded_at?: string | null
          sent_at?: string | null
          snoozed_until?: string | null
          tg_messages?: NonNullable<Json>
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "telegram_notifications_direct_call_id_fkey"
            columns: ["direct_call_id"]
            isOneToOne: false
            referencedRelation: "crm_direct_calls"
            referencedColumns: ["id"]
          },
        ]
      }
      telegram_pending: {
        Row: {
          actions: NonNullable<Json>
          chat_id: number
          created_at: string
          decided_at: string | null
          decided_by: string | null
          id: string
          status: string
          summary: string | null
        }
        ComputedFields: never
        Insert: {
          actions: NonNullable<Json>
          chat_id: number
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          id?: string
          status?: string
          summary?: string | null
        }
        Update: {
          actions?: NonNullable<Json>
          chat_id?: number
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          id?: string
          status?: string
          summary?: string | null
        }
        Relationships: []
      }
      telegram_updates: {
        Row: {
          created_at: string
          update_id: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          update_id: number
        }
        Update: {
          created_at?: string
          update_id?: number
        }
        Relationships: []
      }
      transport_carriers: {
        Row: {
          company: string | null
          country: string
          created_at: string
          email: string | null
          id: string
          is_active: boolean
          name: string
          notes: string | null
          phone: string | null
          served_areas: string[]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company?: string | null
          country: string
          created_at?: string
          email?: string | null
          id?: string
          is_active?: boolean
          name: string
          notes?: string | null
          phone?: string | null
          served_areas?: string[]
          updated_at?: string
        }
        Update: {
          company?: string | null
          country?: string
          created_at?: string
          email?: string | null
          id?: string
          is_active?: boolean
          name?: string
          notes?: string | null
          phone?: string | null
          served_areas?: string[]
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      website_leads: {
        Row: {
          city: string | null
          company: string | null
          created_at: string
          email: string | null
          first_name: string | null
          form_type: string
          id: string
          last_name: string | null
          metadata: Json | null
          notes: string | null
          oven_type: string | null
          phone: string | null
          status: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          company?: string | null
          created_at?: string
          email?: string | null
          first_name?: string | null
          form_type: string
          id?: string
          last_name?: string | null
          metadata?: Json | null
          notes?: string | null
          oven_type?: string | null
          phone?: string | null
          status?: string
          website?: string | null
        }
        Update: {
          city?: string | null
          company?: string | null
          created_at?: string
          email?: string | null
          first_name?: string | null
          form_type?: string
          id?: string
          last_name?: string | null
          metadata?: Json | null
          notes?: string | null
          oven_type?: string | null
          phone?: string | null
          status?: string
          website?: string | null
        }
        Relationships: []
      }
      whatsapp_webhook_events: {
        Row: {
          attempts: number
          delivery_id: string
          event: string
          id: string
          next_attempt_at: string
          payload: NonNullable<Json>
          processed_at: string | null
          processing_error: string | null
          received_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          delivery_id: string
          event: string
          id?: string
          next_attempt_at?: string
          payload: NonNullable<Json>
          processed_at?: string | null
          processing_error?: string | null
          received_at?: string
        }
        Update: {
          attempts?: number
          delivery_id?: string
          event?: string
          id?: string
          next_attempt_at?: string
          payload?: NonNullable<Json>
          processed_at?: string | null
          processing_error?: string | null
          received_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      acquire_email_mailbox: {
        Args: { _id: string; _token: string }
        Returns: boolean
      }
      acquire_mario_autopilot: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      acquire_mario_delivery: { Args: { p_token: string }; Returns: boolean }
      activate_price_list: { Args: { _id: string }; Returns: undefined }
      apply_active_price_list: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      apply_crm_inbound_event: {
        Args: {
          p_duration?: number
          p_forward_call_id?: string
          p_forward_status?: string
          p_id: string
          p_status: string
        }
        Returns: undefined
      }
      approve_mario_research_plan: {
        Args: { p_id: string; p_jobs: Json; p_user: string }
        Returns: boolean
      }
      bruno_message_page: {
        Args: {
          p_before_at?: string
          p_before_id?: string
          p_channel?: string
          p_lead_id: string
          p_limit?: number
        }
        Returns: {
          ai_generated: boolean
          body: string
          channel: string
          created_at: string
          created_by: string | null
          direction: string
          error: string | null
          external_id: string | null
          id: string
          lead_id: string
          metadata: Json | null
          sender: string
          status: string
          subject: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "crm_messages"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      bruno_message_summaries: {
        Args: { p_lead_ids: string[] }
        Returns: {
          channel_counts: Json
          last_at: string
          last_channel: string
          last_contact_at: string
          lead_id: string
          message_count: number
          preview: string
        }[]
      }
      bruno_workspace_summary: { Args: { p_days?: number }; Returns: Json }
      cancel_bruno_action: {
        Args: { p_id: string; p_user: string }
        Returns: boolean
      }
      cancel_mario_research_plan: { Args: { p_id: string }; Returns: boolean }
      claim_bruno_action: {
        Args: { p_id: string; p_user: string }
        Returns: {
          approved_at: string | null
          approved_by: string | null
          args: NonNullable<Json>
          channel: string | null
          created_at: string
          error_code: string | null
          expires_at: string
          finished_at: string | null
          id: string
          lead_id: string | null
          message_id: string | null
          request_text: string
          requested_by: string
          requested_label: string | null
          result: NonNullable<Json>
          scheduled_at: string | null
          source: string
          started_at: string | null
          status: string
          tool_name: string
          updated_at: string
          voice_call_id: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "bruno_actions"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      claim_bruno_call_plan: {
        Args: { p_id: string; p_token: string }
        Returns: {
          approved_at: string | null
          approved_by: string | null
          call_type: string
          created_at: string
          gap_minutes: number
          id: string
          instructions: string | null
          last_error: string | null
          lease_until: string | null
          objective: string
          requested_by: string | null
          status: string
          tick_token: string
          title: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "bruno_call_plans"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      claim_bruno_voice_result: {
        Args: { p_call: string; p_token: string }
        Returns: {
          attempts: number
          call_id: string
          created_at: string
          error_code: string | null
          lease_until: string | null
          next_attempt_at: string
          recording_url: string | null
          status: string
          token: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "bruno_voice_result_jobs"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      claim_bruno_welcome_job: {
        Args: { p_id: string; p_token: string }
        Returns: {
          call_at: string | null
          call_id: string | null
          channel_choice: string | null
          created_at: string
          form_type: string | null
          id: string
          language: string | null
          lead_id: string
          lease_until: string | null
          message_id: string
          reason: string | null
          sent_at: string | null
          status: string
          tick_token: string
          updated_at: string
          website_lead_id: string | null
          whatsapp_line: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "bruno_welcome_jobs"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      claim_crm_call_result: {
        Args: { p_call: string; p_lease: string; p_token: string }
        Returns: {
          attempts: number
          call_id: string
          created_at: string
          error: string | null
          lease_token: string | null
          lease_until: string | null
          next_attempt_at: string
          recording_id: string
          recording_path: string | null
          status: string
          summary: string | null
          transcript: string | null
          updated_at: string
          worker_token: string
        }[]
        SetofOptions: {
          from: "*"
          to: "crm_call_results"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      claim_mario_research_callback: {
        Args: { p_id: string; p_token: string }
        Returns: {
          callback_claimed: boolean
          created_at: string
          error: string | null
          id: string
          input: NonNullable<Json>
          kind: string
          lease_until: string | null
          not_before: string
          ordinal: number
          plan_id: string
          result: Json | null
          status: string
          updated_at: string
          worker_token: string
        }[]
        SetofOptions: {
          from: "*"
          to: "outreach_research_jobs"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      claim_mario_research_job: {
        Args: { p_id: string; p_token: string }
        Returns: {
          callback_claimed: boolean
          created_at: string
          error: string | null
          id: string
          input: NonNullable<Json>
          kind: string
          lease_until: string | null
          not_before: string
          ordinal: number
          plan_id: string
          result: Json | null
          status: string
          updated_at: string
          worker_token: string
        }[]
        SetofOptions: {
          from: "*"
          to: "outreach_research_jobs"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      claim_mario_run: {
        Args: { p_input: Json; p_kind: string; p_user: string }
        Returns: string
      }
      claim_roberta_run: {
        Args: { _id: string; _token: string }
        Returns: {
          campaign_id: string | null
          created_at: string
          error: string | null
          finished_at: string | null
          id: string
          lease_until: string | null
          period_key: string
          started_at: string | null
          status: string
          worker_token: string
        }[]
        SetofOptions: {
          from: "*"
          to: "marketing_agent_runs"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      fail_mario_research_job: {
        Args: { p_error: string; p_id: string; p_token: string }
        Returns: undefined
      }
      finish_mario_research_job: {
        Args: { p_id: string; p_result: Json; p_token: string }
        Returns: boolean
      }
      get_user_emails: {
        Args: { user_ids: string[] }
        Returns: {
          email: string
          user_id: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      kick_bruno_call_plans: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      kick_bruno_voice_results: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      kick_bruno_welcome: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      mario_crm_organization_summary: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      mario_due_outbox: {
        Args: Record<PropertyKey, never>
        Returns: {
          accepted_at: string | null
          append_attempted_at: string | null
          attempted_at: string | null
          copy_status: string
          created_at: string
          id: string
          last_error: string | null
          message_id: string
          mime: string | null
          outreach_message_id: string
          prospect_id: string
          recipient: string
          rendered_html: string
          rendered_text: string
          sent_folder: string | null
          smtp_status: string
          subject: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "outreach_outbox"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      mario_effective_daily_limit: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      mario_existing_organization: {
        Args: { p_domain: string }
        Returns: boolean
      }
      mario_kpis: { Args: Record<PropertyKey, never>; Returns: Json }
      mario_prospect_summary: {
        Args: Record<PropertyKey, never>
        Returns: {
          country: string
          kind: string
          status: string
          total: number
        }[]
      }
      mario_reply_match: {
        Args: { p_sender: string }
        Returns: {
          email: string
          id: string
        }[]
      }
      project_mario_acceptance: { Args: { p_id: string }; Returns: undefined }
      queue_roberta_run: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      reconcile_bruno_uk_status: {
        Args: { p_external_id: string }
        Returns: boolean
      }
      reserve_mario_submission: {
        Args: { p_id: string; p_token: string }
        Returns: boolean
      }
      roberta_news_period: { Args: { p_date: string }; Returns: string }
      save_bruno_voice_callback: {
        Args: { p_call: string; p_notes: string; p_when: string }
        Returns: undefined
      }
      save_bruno_voice_qualification: {
        Args: { p_call: string; p_facts: Json; p_summary: string }
        Returns: undefined
      }
      save_email_signature: {
        Args: { _fields: Json; _id: string; _mailbox: string }
        Returns: {
          address: string
          company: string
          created_at: string
          email: string
          id: string
          is_default: boolean
          mailbox_id: string
          name: string
          phone: string
          role: string
          updated_at: string
          website: string
          whatsapp: string
        }
        SetofOptions: {
          from: "*"
          to: "email_signatures"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      save_product_material: {
        Args: { _fields: Json; _id: string; _product_ids: string[] }
        Returns: string
      }
      telegram_call_has_no_answer: {
        Args: { p_metadata: Json }
        Returns: boolean
      }
      telegram_cron_kick: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "user" | "commerciale" | "produzione"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user", "commerciale", "produzione"],
    },
  },
} as const
