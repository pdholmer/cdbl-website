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
      assistance_requests: {
        Row: {
          cart_id: string
          contact_name: string
          contact_phone: string
          created_at: string
          decided_at: string | null
          decided_by: string | null
          decision_note: string | null
          guardian_id: string | null
          household_id: string
          id: string
          league_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          cart_id: string
          contact_name: string
          contact_phone: string
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          decision_note?: string | null
          guardian_id?: string | null
          household_id: string
          id?: string
          league_id?: string
          status?: string
        }
        Update: {
          cart_id?: string
          contact_name?: string
          contact_phone?: string
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          decision_note?: string | null
          guardian_id?: string | null
          household_id?: string
          id?: string
          league_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "assistance_requests_cart_id_fkey"
            columns: ["cart_id"]
            isOneToOne: false
            referencedRelation: "carts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assistance_requests_guardian_id_fkey"
            columns: ["guardian_id"]
            isOneToOne: false
            referencedRelation: "guardians"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assistance_requests_household_id_fkey"
            columns: ["household_id"]
            isOneToOne: false
            referencedRelation: "households"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assistance_requests_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
        ]
      }
      assistant_conversations: {
        Row: {
          expires_at: string
          first_page: string | null
          id: string
          last_message_at: string
          league_id: string
          session_key: string
          started_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          expires_at?: string
          first_page?: string | null
          id?: string
          last_message_at?: string
          league_id: string
          session_key: string
          started_at?: string
          user_id?: string | null
        }
        Update: {
          expires_at?: string
          first_page?: string | null
          id?: string
          last_message_at?: string
          league_id?: string
          session_key?: string
          started_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "assistant_conversations_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
        ]
      }
      assistant_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          league_id: string
          page_path: string | null
          role: string
        }
        ComputedFields: never
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          league_id: string
          page_path?: string | null
          role: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          league_id?: string
          page_path?: string | null
          role?: string
        }
        Relationships: [
          {
            foreignKeyName: "assistant_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "assistant_conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assistant_messages_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
        ]
      }
      assistant_requests: {
        Row: {
          admin_notes: string | null
          conversation_id: string | null
          created_at: string
          details: string | null
          expires_at: string
          id: string
          kind: string
          league_id: string
          owner_emailed_at: string | null
          page_path: string | null
          requester_email: string
          requester_name: string
          status: string
          summary: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          conversation_id?: string | null
          created_at?: string
          details?: string | null
          expires_at?: string
          id?: string
          kind: string
          league_id: string
          owner_emailed_at?: string | null
          page_path?: string | null
          requester_email: string
          requester_name: string
          status?: string
          summary: string
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          conversation_id?: string | null
          created_at?: string
          details?: string | null
          expires_at?: string
          id?: string
          kind?: string
          league_id?: string
          owner_emailed_at?: string | null
          page_path?: string | null
          requester_email?: string
          requester_name?: string
          status?: string
          summary?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "assistant_requests_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "assistant_conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assistant_requests_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
        ]
      }
      cart_items: {
        Row: {
          amount: number
          cart_id: string
          created_at: string
          discount_id: string | null
          id: string
          label: string
          league_id: string
          line_type: string
          lock_id: string
          registration_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          cart_id: string
          created_at?: string
          discount_id?: string | null
          id?: string
          label: string
          league_id?: string
          line_type: string
          lock_id: string
          registration_id?: string | null
        }
        Update: {
          amount?: number
          cart_id?: string
          created_at?: string
          discount_id?: string | null
          id?: string
          label?: string
          league_id?: string
          line_type?: string
          lock_id?: string
          registration_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cart_items_cart_id_fkey"
            columns: ["cart_id"]
            isOneToOne: false
            referencedRelation: "carts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cart_items_discount_id_fkey"
            columns: ["discount_id"]
            isOneToOne: false
            referencedRelation: "discounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cart_items_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cart_items_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "registrations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cart_items_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "roster_eligible"
            referencedColumns: ["registration_id"]
          },
          {
            foreignKeyName: "cart_items_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "v_player_current"
            referencedColumns: ["registration_id"]
          },
        ]
      }
      carts: {
        Row: {
          created_at: string
          created_by_guardian: string | null
          discount_code_id: string | null
          household_id: string
          id: string
          league_id: string
          lock_expires_at: string | null
          lock_id: string | null
          locked_at: string | null
          locked_total: number | null
          season_id: string
          status: string
          stripe_session_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by_guardian?: string | null
          discount_code_id?: string | null
          household_id: string
          id?: string
          league_id?: string
          lock_expires_at?: string | null
          lock_id?: string | null
          locked_at?: string | null
          locked_total?: number | null
          season_id: string
          status?: string
          stripe_session_id?: string | null
        }
        Update: {
          created_at?: string
          created_by_guardian?: string | null
          discount_code_id?: string | null
          household_id?: string
          id?: string
          league_id?: string
          lock_expires_at?: string | null
          lock_id?: string | null
          locked_at?: string | null
          locked_total?: number | null
          season_id?: string
          status?: string
          stripe_session_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "carts_created_by_guardian_fkey"
            columns: ["created_by_guardian"]
            isOneToOne: false
            referencedRelation: "guardians"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "carts_discount_code_id_fkey"
            columns: ["discount_code_id"]
            isOneToOne: false
            referencedRelation: "discounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "carts_household_id_fkey"
            columns: ["household_id"]
            isOneToOne: false
            referencedRelation: "households"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "carts_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "carts_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      coach_invitations: {
        Row: {
          accepted_at: string | null
          created_at: string | null
          division_id: string | null
          email: string
          expires_at: string | null
          first_name: string
          id: string
          invited_by: string | null
          last_name: string
          league_id: string
          phone: string | null
          program_id: string | null
          status: string | null
          team_id: string | null
          token: string | null
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          created_at?: string | null
          division_id?: string | null
          email: string
          expires_at?: string | null
          first_name: string
          id?: string
          invited_by?: string | null
          last_name: string
          league_id?: string
          phone?: string | null
          program_id?: string | null
          status?: string | null
          team_id?: string | null
          token?: string | null
        }
        Update: {
          accepted_at?: string | null
          created_at?: string | null
          division_id?: string | null
          email?: string
          expires_at?: string | null
          first_name?: string
          id?: string
          invited_by?: string | null
          last_name?: string
          league_id?: string
          phone?: string | null
          program_id?: string | null
          status?: string | null
          team_id?: string | null
          token?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "coach_invitations_division_id_fkey"
            columns: ["division_id"]
            isOneToOne: false
            referencedRelation: "divisions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coach_invitations_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coach_invitations_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coach_invitations_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "team_roster_counts"
            referencedColumns: ["team_id"]
          },
          {
            foreignKeyName: "coach_invitations_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      coaches: {
        Row: {
          admin_notes: string | null
          background_check_date: string | null
          background_check_expiry: string | null
          background_check_status: string | null
          certifications: Json | null
          coaching_experience: string | null
          created_at: string | null
          email: string
          first_name: string
          id: string
          last_name: string
          league_id: string
          phone: string
          status: string | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          background_check_date?: string | null
          background_check_expiry?: string | null
          background_check_status?: string | null
          certifications?: Json | null
          coaching_experience?: string | null
          created_at?: string | null
          email: string
          first_name: string
          id?: string
          last_name: string
          league_id?: string
          phone: string
          status?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          admin_notes?: string | null
          background_check_date?: string | null
          background_check_expiry?: string | null
          background_check_status?: string | null
          certifications?: Json | null
          coaching_experience?: string | null
          created_at?: string | null
          email?: string
          first_name?: string
          id?: string
          last_name?: string
          league_id?: string
          phone?: string
          status?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "coaches_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
        ]
      }
      commissioner_assignments: {
        Row: {
          assigned_by: string | null
          created_at: string | null
          division_id: string | null
          id: string
          program_id: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_by?: string | null
          created_at?: string | null
          division_id?: string | null
          id?: string
          program_id: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          assigned_by?: string | null
          created_at?: string | null
          division_id?: string | null
          id?: string
          program_id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "commissioner_assignments_division_id_fkey"
            columns: ["division_id"]
            isOneToOne: false
            referencedRelation: "divisions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commissioner_assignments_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      committee_tasks: {
        Row: {
          assigned_to: string | null
          committee: string
          completed_at: string | null
          created_at: string
          created_by: string | null
          description: string | null
          due_date: string | null
          id: string
          notes: string | null
          priority: string | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          committee: string
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          notes?: string | null
          priority?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          assigned_to?: string | null
          committee?: string
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          notes?: string | null
          priority?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      communication_preferences: {
        Row: {
          category_opt_outs: string[]
          email_enabled: boolean
          guardian_id: string | null
          id: string
          league_id: string
          push_enabled: boolean
          quiet_hours_end: string | null
          quiet_hours_start: string | null
          sms_enabled: boolean
          unsubscribe_token: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          category_opt_outs?: string[]
          email_enabled?: boolean
          guardian_id?: string | null
          id?: string
          league_id?: string
          push_enabled?: boolean
          quiet_hours_end?: string | null
          quiet_hours_start?: string | null
          sms_enabled?: boolean
          unsubscribe_token?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          category_opt_outs?: string[]
          email_enabled?: boolean
          guardian_id?: string | null
          id?: string
          league_id?: string
          push_enabled?: boolean
          quiet_hours_end?: string | null
          quiet_hours_start?: string | null
          sms_enabled?: boolean
          unsubscribe_token?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "communication_preferences_guardian_id_fkey"
            columns: ["guardian_id"]
            isOneToOne: false
            referencedRelation: "guardians"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "communication_preferences_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
        ]
      }
      comps: {
        Row: {
          amount: number
          approved_at: string
          approved_by: string
          assistance_request_id: string | null
          cart_id: string | null
          id: string
          league_id: string
          reason: string
          registration_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          approved_at?: string
          approved_by: string
          assistance_request_id?: string | null
          cart_id?: string | null
          id?: string
          league_id?: string
          reason: string
          registration_id: string
        }
        Update: {
          amount?: number
          approved_at?: string
          approved_by?: string
          assistance_request_id?: string | null
          cart_id?: string | null
          id?: string
          league_id?: string
          reason?: string
          registration_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "comps_assistance_request_id_fkey"
            columns: ["assistance_request_id"]
            isOneToOne: false
            referencedRelation: "assistance_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "comps_cart_id_fkey"
            columns: ["cart_id"]
            isOneToOne: false
            referencedRelation: "carts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "comps_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "comps_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "registrations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "comps_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "roster_eligible"
            referencedColumns: ["registration_id"]
          },
          {
            foreignKeyName: "comps_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "v_player_current"
            referencedColumns: ["registration_id"]
          },
        ]
      }
      concession_employees: {
        Row: {
          created_at: string
          email: string | null
          first_name: string
          id: string
          last_name: string
          notes: string | null
          phone: string | null
          role: string
          status: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          first_name: string
          id?: string
          last_name: string
          notes?: string | null
          phone?: string | null
          role?: string
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string | null
          first_name?: string
          id?: string
          last_name?: string
          notes?: string | null
          phone?: string | null
          role?: string
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      concession_inventory: {
        Row: {
          category: string
          created_at: string
          current_quantity: number
          id: string
          is_active: boolean | null
          item_name: string
          last_restocked_at: string | null
          minimum_quantity: number
          notes: string | null
          sale_price: number | null
          unit_cost: number | null
          unit_type: string
          updated_at: string
          vendor: string | null
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          current_quantity?: number
          id?: string
          is_active?: boolean | null
          item_name: string
          last_restocked_at?: string | null
          minimum_quantity?: number
          notes?: string | null
          sale_price?: number | null
          unit_cost?: number | null
          unit_type?: string
          updated_at?: string
          vendor?: string | null
        }
        Update: {
          category?: string
          created_at?: string
          current_quantity?: number
          id?: string
          is_active?: boolean | null
          item_name?: string
          last_restocked_at?: string | null
          minimum_quantity?: number
          notes?: string | null
          sale_price?: number | null
          unit_cost?: number | null
          unit_type?: string
          updated_at?: string
          vendor?: string | null
        }
        Relationships: []
      }
      concession_shifts: {
        Row: {
          created_at: string
          employee_id: string | null
          end_time: string
          id: string
          notes: string | null
          shift_date: string
          start_time: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          employee_id?: string | null
          end_time: string
          id?: string
          notes?: string | null
          shift_date: string
          start_time: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          employee_id?: string | null
          end_time?: string
          id?: string
          notes?: string | null
          shift_date?: string
          start_time?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "concession_shifts_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "concession_employees"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_messages: {
        Row: {
          assigned_to: string | null
          created_at: string
          email: string
          id: string
          league_id: string | null
          message: string
          name: string
          phone: string | null
          read_at: string | null
          responded_at: string | null
          status: string
          subject: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          created_at?: string
          email: string
          id?: string
          league_id?: string | null
          message: string
          name: string
          phone?: string | null
          read_at?: string | null
          responded_at?: string | null
          status?: string
          subject: string
        }
        Update: {
          assigned_to?: string | null
          created_at?: string
          email?: string
          id?: string
          league_id?: string | null
          message?: string
          name?: string
          phone?: string | null
          read_at?: string | null
          responded_at?: string | null
          status?: string
          subject?: string
        }
        Relationships: [
          {
            foreignKeyName: "contact_messages_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
        ]
      }
      coverage_mode_events: {
        Row: {
          changed_by: string | null
          created_at: string
          id: string
          league_id: string
          note: string | null
          turned_on: boolean
        }
        ComputedFields: never
        Insert: {
          changed_by?: string | null
          created_at?: string
          id?: string
          league_id?: string
          note?: string | null
          turned_on: boolean
        }
        Update: {
          changed_by?: string | null
          created_at?: string
          id?: string
          league_id?: string
          note?: string | null
          turned_on?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "coverage_mode_events_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
        ]
      }
      device_tokens: {
        Row: {
          active: boolean
          created_at: string
          id: string
          last_seen_at: string
          league_id: string
          platform: string
          token: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          last_seen_at?: string
          league_id?: string
          platform: string
          token: string
          user_id: string
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          last_seen_at?: string
          league_id?: string
          platform?: string
          token?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "device_tokens_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
        ]
      }
      discount_redemptions: {
        Row: {
          amount: number
          applied_by: string | null
          cart_id: string | null
          created_at: string
          discount_id: string
          household_id: string | null
          id: string
          league_id: string
          note: string | null
          registration_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          applied_by?: string | null
          cart_id?: string | null
          created_at?: string
          discount_id: string
          household_id?: string | null
          id?: string
          league_id?: string
          note?: string | null
          registration_id: string
        }
        Update: {
          amount?: number
          applied_by?: string | null
          cart_id?: string | null
          created_at?: string
          discount_id?: string
          household_id?: string | null
          id?: string
          league_id?: string
          note?: string | null
          registration_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "discount_redemptions_cart_id_fkey"
            columns: ["cart_id"]
            isOneToOne: false
            referencedRelation: "carts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "discount_redemptions_discount_id_fkey"
            columns: ["discount_id"]
            isOneToOne: false
            referencedRelation: "discounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "discount_redemptions_household_id_fkey"
            columns: ["household_id"]
            isOneToOne: false
            referencedRelation: "households"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "discount_redemptions_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "discount_redemptions_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "registrations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "discount_redemptions_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "roster_eligible"
            referencedColumns: ["registration_id"]
          },
          {
            foreignKeyName: "discount_redemptions_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "v_player_current"
            referencedColumns: ["registration_id"]
          },
        ]
      }
      discounts: {
        Row: {
          amount: number
          code: string | null
          created_at: string
          id: string
          in_house_only: boolean
          is_active: boolean
          kind: string
          league_id: string
          max_redemptions: number | null
          name: string
          per_household_limit: number | null
          season_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          code?: string | null
          created_at?: string
          id?: string
          in_house_only?: boolean
          is_active?: boolean
          kind: string
          league_id?: string
          max_redemptions?: number | null
          name: string
          per_household_limit?: number | null
          season_id?: string | null
        }
        Update: {
          amount?: number
          code?: string | null
          created_at?: string
          id?: string
          in_house_only?: boolean
          is_active?: boolean
          kind?: string
          league_id?: string
          max_redemptions?: number | null
          name?: string
          per_household_limit?: number | null
          season_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "discounts_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "discounts_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      division_fee_changes: {
        Row: {
          changed_at: string
          changed_by: string | null
          division_id: string
          id: string
          league_id: string
          new_cost: number | null
          old_cost: number | null
        }
        ComputedFields: never
        Insert: {
          changed_at?: string
          changed_by?: string | null
          division_id: string
          id?: string
          league_id?: string
          new_cost?: number | null
          old_cost?: number | null
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          division_id?: string
          id?: string
          league_id?: string
          new_cost?: number | null
          old_cost?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "division_fee_changes_division_id_fkey"
            columns: ["division_id"]
            isOneToOne: false
            referencedRelation: "divisions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "division_fee_changes_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
        ]
      }
      divisions: {
        Row: {
          age_range: string
          capacity: number | null
          cost: number | null
          cost_confirmed_at: string | null
          created_at: string | null
          default_max_roster_size: number | null
          default_min_roster_size: number | null
          description: string | null
          display_label: string | null
          display_order: number | null
          eligibility_confirmed_at: string | null
          eligibility_mode: string
          features: Json | null
          id: string
          league_id: string
          max_age: number | null
          max_grade: number | null
          min_age: number | null
          min_grade: number | null
          name: string
          program_id: string
          schedule_notes: string | null
          season_length: string | null
          typical_ages: string | null
          updated_at: string | null
          waitlist_enabled: boolean
        }
        ComputedFields: never
        Insert: {
          age_range: string
          capacity?: number | null
          cost?: number | null
          cost_confirmed_at?: string | null
          created_at?: string | null
          default_max_roster_size?: number | null
          default_min_roster_size?: number | null
          description?: string | null
          display_label?: string | null
          display_order?: number | null
          eligibility_confirmed_at?: string | null
          eligibility_mode?: string
          features?: Json | null
          id?: string
          league_id?: string
          max_age?: number | null
          max_grade?: number | null
          min_age?: number | null
          min_grade?: number | null
          name: string
          program_id: string
          schedule_notes?: string | null
          season_length?: string | null
          typical_ages?: string | null
          updated_at?: string | null
          waitlist_enabled?: boolean
        }
        Update: {
          age_range?: string
          capacity?: number | null
          cost?: number | null
          cost_confirmed_at?: string | null
          created_at?: string | null
          default_max_roster_size?: number | null
          default_min_roster_size?: number | null
          description?: string | null
          display_label?: string | null
          display_order?: number | null
          eligibility_confirmed_at?: string | null
          eligibility_mode?: string
          features?: Json | null
          id?: string
          league_id?: string
          max_age?: number | null
          max_grade?: number | null
          min_age?: number | null
          min_grade?: number | null
          name?: string
          program_id?: string
          schedule_notes?: string | null
          season_length?: string | null
          typical_ages?: string | null
          updated_at?: string | null
          waitlist_enabled?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "divisions_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "divisions_league_program_fkey"
            columns: ["league_id", "program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["league_id", "id"]
          },
        ]
      }
      draft_picks: {
        Row: {
          created_at: string | null
          draft_id: string
          draft_team_id: string
          id: string
          is_auto_pick: boolean | null
          pick_in_round: number
          pick_number: number
          picked_at: string | null
          player_id: string
          round_number: number
          time_spent: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          draft_id: string
          draft_team_id: string
          id?: string
          is_auto_pick?: boolean | null
          pick_in_round: number
          pick_number: number
          picked_at?: string | null
          player_id: string
          round_number: number
          time_spent?: number | null
        }
        Update: {
          created_at?: string | null
          draft_id?: string
          draft_team_id?: string
          id?: string
          is_auto_pick?: boolean | null
          pick_in_round?: number
          pick_number?: number
          picked_at?: string | null
          player_id?: string
          round_number?: number
          time_spent?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "draft_picks_draft_id_fkey"
            columns: ["draft_id"]
            isOneToOne: false
            referencedRelation: "drafts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "draft_picks_draft_team_id_fkey"
            columns: ["draft_team_id"]
            isOneToOne: false
            referencedRelation: "draft_teams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "draft_picks_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "draft_picks_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "v_player_current"
            referencedColumns: ["player_id"]
          },
        ]
      }
      draft_player_pool: {
        Row: {
          created_at: string | null
          draft_id: string
          draft_notes: string | null
          id: string
          is_available: boolean | null
          player_id: string
          skill_rating: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          draft_id: string
          draft_notes?: string | null
          id?: string
          is_available?: boolean | null
          player_id: string
          skill_rating?: number | null
        }
        Update: {
          created_at?: string | null
          draft_id?: string
          draft_notes?: string | null
          id?: string
          is_available?: boolean | null
          player_id?: string
          skill_rating?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "draft_player_pool_draft_id_fkey"
            columns: ["draft_id"]
            isOneToOne: false
            referencedRelation: "drafts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "draft_player_pool_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "draft_player_pool_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "v_player_current"
            referencedColumns: ["player_id"]
          },
        ]
      }
      draft_player_queues: {
        Row: {
          created_at: string | null
          draft_team_id: string
          id: string
          player_id: string
          queue_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          draft_team_id: string
          id?: string
          player_id: string
          queue_order: number
        }
        Update: {
          created_at?: string | null
          draft_team_id?: string
          id?: string
          player_id?: string
          queue_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "draft_player_queues_draft_team_id_fkey"
            columns: ["draft_team_id"]
            isOneToOne: false
            referencedRelation: "draft_teams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "draft_player_queues_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "draft_player_queues_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "v_player_current"
            referencedColumns: ["player_id"]
          },
        ]
      }
      draft_teams: {
        Row: {
          auto_pick_enabled: boolean | null
          coach_user_id: string | null
          created_at: string | null
          draft_id: string
          draft_order: number
          id: string
          is_ready: boolean | null
          team_id: string
        }
        ComputedFields: never
        Insert: {
          auto_pick_enabled?: boolean | null
          coach_user_id?: string | null
          created_at?: string | null
          draft_id: string
          draft_order: number
          id?: string
          is_ready?: boolean | null
          team_id: string
        }
        Update: {
          auto_pick_enabled?: boolean | null
          coach_user_id?: string | null
          created_at?: string | null
          draft_id?: string
          draft_order?: number
          id?: string
          is_ready?: boolean | null
          team_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "draft_teams_draft_id_fkey"
            columns: ["draft_id"]
            isOneToOne: false
            referencedRelation: "drafts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "draft_teams_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "team_roster_counts"
            referencedColumns: ["team_id"]
          },
          {
            foreignKeyName: "draft_teams_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      drafts: {
        Row: {
          actual_start: string | null
          auto_pick_enabled: boolean | null
          completed_at: string | null
          created_at: string | null
          created_by: string | null
          current_pick: number | null
          current_round: number | null
          division_id: string | null
          draft_type: string | null
          id: string
          name: string
          pick_time_limit: number | null
          program_id: string | null
          scheduled_start: string | null
          season_year: number
          status: string | null
          total_rounds: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          actual_start?: string | null
          auto_pick_enabled?: boolean | null
          completed_at?: string | null
          created_at?: string | null
          created_by?: string | null
          current_pick?: number | null
          current_round?: number | null
          division_id?: string | null
          draft_type?: string | null
          id?: string
          name: string
          pick_time_limit?: number | null
          program_id?: string | null
          scheduled_start?: string | null
          season_year: number
          status?: string | null
          total_rounds?: number | null
          updated_at?: string | null
        }
        Update: {
          actual_start?: string | null
          auto_pick_enabled?: boolean | null
          completed_at?: string | null
          created_at?: string | null
          created_by?: string | null
          current_pick?: number | null
          current_round?: number | null
          division_id?: string | null
          draft_type?: string | null
          id?: string
          name?: string
          pick_time_limit?: number | null
          program_id?: string | null
          scheduled_start?: string | null
          season_year?: number
          status?: string | null
          total_rounds?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "drafts_division_id_fkey"
            columns: ["division_id"]
            isOneToOne: false
            referencedRelation: "divisions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "drafts_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      email_bounces: {
        Row: {
          bounce_type: string
          bounced_at: string
          created_at: string
          email: string
          id: string
          league_id: string | null
          notes: string | null
          reason: string | null
          resolved: boolean
          resolved_at: string | null
          resolved_by: string | null
          source: string | null
        }
        ComputedFields: never
        Insert: {
          bounce_type?: string
          bounced_at?: string
          created_at?: string
          email: string
          id?: string
          league_id?: string | null
          notes?: string | null
          reason?: string | null
          resolved?: boolean
          resolved_at?: string | null
          resolved_by?: string | null
          source?: string | null
        }
        Update: {
          bounce_type?: string
          bounced_at?: string
          created_at?: string
          email?: string
          id?: string
          league_id?: string | null
          notes?: string | null
          reason?: string | null
          resolved?: boolean
          resolved_at?: string | null
          resolved_by?: string | null
          source?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "email_bounces_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
        ]
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_suppressions: {
        Row: {
          created_at: string
          detail: string | null
          email: string
          id: string
          league_id: string
          reason: Database["public"]["Enums"]["suppression_reason"]
          released_at: string | null
          released_by: string | null
          source: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detail?: string | null
          email: string
          id?: string
          league_id?: string
          reason: Database["public"]["Enums"]["suppression_reason"]
          released_at?: string | null
          released_by?: string | null
          source?: string | null
        }
        Update: {
          created_at?: string
          detail?: string | null
          email?: string
          id?: string
          league_id?: string
          reason?: Database["public"]["Enums"]["suppression_reason"]
          released_at?: string | null
          released_by?: string | null
          source?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "email_suppressions_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
        ]
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      evaluation_events: {
        Row: {
          created_at: string
          created_by: string | null
          division_id: string | null
          event_date: string | null
          event_type: string
          id: string
          is_open: boolean
          league_id: string
          name: string
          scale_max: number
          season_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          division_id?: string | null
          event_date?: string | null
          event_type: string
          id?: string
          is_open?: boolean
          league_id?: string
          name: string
          scale_max?: number
          season_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          division_id?: string | null
          event_date?: string | null
          event_type?: string
          id?: string
          is_open?: boolean
          league_id?: string
          name?: string
          scale_max?: number
          season_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "evaluation_events_league_division_fk"
            columns: ["league_id", "division_id"]
            isOneToOne: false
            referencedRelation: "divisions"
            referencedColumns: ["league_id", "id"]
          },
          {
            foreignKeyName: "evaluation_events_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evaluation_events_league_season_fk"
            columns: ["league_id", "season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["league_id", "id"]
          },
        ]
      }
      evaluations: {
        Row: {
          bib_number: string | null
          catching: number | null
          created_at: string
          evaluation_event_id: string
          evaluator_id: string
          evaluator_notes: string | null
          fielding: number | null
          hitting: number | null
          id: string
          is_final: boolean
          league_id: string
          overall: number | null
          parent_summary: string | null
          player_id: string
          running: number | null
          season_id: string | null
          throwing: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bib_number?: string | null
          catching?: number | null
          created_at?: string
          evaluation_event_id: string
          evaluator_id?: string
          evaluator_notes?: string | null
          fielding?: number | null
          hitting?: number | null
          id?: string
          is_final?: boolean
          league_id?: string
          overall?: number | null
          parent_summary?: string | null
          player_id: string
          running?: number | null
          season_id?: string | null
          throwing?: number | null
          updated_at?: string
        }
        Update: {
          bib_number?: string | null
          catching?: number | null
          created_at?: string
          evaluation_event_id?: string
          evaluator_id?: string
          evaluator_notes?: string | null
          fielding?: number | null
          hitting?: number | null
          id?: string
          is_final?: boolean
          league_id?: string
          overall?: number | null
          parent_summary?: string | null
          player_id?: string
          running?: number | null
          season_id?: string | null
          throwing?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "evaluations_league_event_fk"
            columns: ["league_id", "evaluation_event_id"]
            isOneToOne: false
            referencedRelation: "evaluation_events"
            referencedColumns: ["league_id", "id"]
          },
          {
            foreignKeyName: "evaluations_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evaluations_league_player_fk"
            columns: ["league_id", "player_id"]
            isOneToOne: false
            referencedRelation: "league_players"
            referencedColumns: ["league_id", "player_id"]
          },
          {
            foreignKeyName: "evaluations_league_season_fk"
            columns: ["league_id", "season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["league_id", "id"]
          },
        ]
      }
      external_calendar_events: {
        Row: {
          all_day: boolean
          away_team_id: string | null
          calendar_color: string | null
          calendar_id: string
          calendar_name: string | null
          created_at: string
          description: string | null
          division_id: string | null
          end_date: string | null
          end_time: string | null
          event_category: string
          event_key: string
          external_uid: string
          facility_area: string | null
          facility_field: string | null
          facility_path: string | null
          facility_site: string | null
          field_number: string | null
          home_team_id: string | null
          id: string
          is_cancelled: boolean
          last_seen_at: string
          location: string | null
          program_id: string | null
          raw_data: Json | null
          removed_at: string | null
          start_date: string
          start_time: string | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          all_day?: boolean
          away_team_id?: string | null
          calendar_color?: string | null
          calendar_id: string
          calendar_name?: string | null
          created_at?: string
          description?: string | null
          division_id?: string | null
          end_date?: string | null
          end_time?: string | null
          event_category?: string
          event_key: string
          external_uid: string
          facility_area?: string | null
          facility_field?: string | null
          facility_path?: string | null
          facility_site?: string | null
          field_number?: string | null
          home_team_id?: string | null
          id?: string
          is_cancelled?: boolean
          last_seen_at?: string
          location?: string | null
          program_id?: string | null
          raw_data?: Json | null
          removed_at?: string | null
          start_date: string
          start_time?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          all_day?: boolean
          away_team_id?: string | null
          calendar_color?: string | null
          calendar_id?: string
          calendar_name?: string | null
          created_at?: string
          description?: string | null
          division_id?: string | null
          end_date?: string | null
          end_time?: string | null
          event_category?: string
          event_key?: string
          external_uid?: string
          facility_area?: string | null
          facility_field?: string | null
          facility_path?: string | null
          facility_site?: string | null
          field_number?: string | null
          home_team_id?: string | null
          id?: string
          is_cancelled?: boolean
          last_seen_at?: string
          location?: string | null
          program_id?: string | null
          raw_data?: Json | null
          removed_at?: string | null
          start_date?: string
          start_time?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "external_calendar_events_calendar_id_fkey"
            columns: ["calendar_id"]
            isOneToOne: false
            referencedRelation: "external_calendars"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "external_calendar_events_division_id_fkey"
            columns: ["division_id"]
            isOneToOne: false
            referencedRelation: "divisions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "external_calendar_events_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      external_calendars: {
        Row: {
          color: string | null
          created_at: string
          created_by: string | null
          ical_url: string
          id: string
          is_active: boolean
          last_sync_message: string | null
          last_sync_status: string | null
          last_synced_at: string | null
          name: string
          source: string
          source_url: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string
          created_by?: string | null
          ical_url: string
          id?: string
          is_active?: boolean
          last_sync_message?: string | null
          last_sync_status?: string | null
          last_synced_at?: string | null
          name: string
          source?: string
          source_url?: string | null
          updated_at?: string
        }
        Update: {
          color?: string | null
          created_at?: string
          created_by?: string | null
          ical_url?: string
          id?: string
          is_active?: boolean
          last_sync_message?: string | null
          last_sync_status?: string | null
          last_synced_at?: string | null
          name?: string
          source?: string
          source_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      faqs: {
        Row: {
          answer: string
          created_at: string | null
          display_order: number | null
          id: string
          program_id: string | null
          question: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          answer: string
          created_at?: string | null
          display_order?: number | null
          id?: string
          program_id?: string | null
          question: string
          updated_at?: string | null
        }
        Update: {
          answer?: string
          created_at?: string | null
          display_order?: number | null
          id?: string
          program_id?: string | null
          question?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "faqs_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_faqs_program"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      form_documents: {
        Row: {
          body: string
          created_at: string
          created_by: string | null
          display_order: number
          form_key: string
          id: string
          is_placeholder: boolean
          kind: string
          league_id: string
          required: boolean
          requires_resign: boolean
          title: string
          version: number
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          created_by?: string | null
          display_order?: number
          form_key: string
          id?: string
          is_placeholder?: boolean
          kind?: string
          league_id?: string
          required?: boolean
          requires_resign?: boolean
          title: string
          version: number
        }
        Update: {
          body?: string
          created_at?: string
          created_by?: string | null
          display_order?: number
          form_key?: string
          id?: string
          is_placeholder?: boolean
          kind?: string
          league_id?: string
          required?: boolean
          requires_resign?: boolean
          title?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "form_documents_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
        ]
      }
      games: {
        Row: {
          away_score: number | null
          away_team_id: string | null
          cancellation_reason: string | null
          created_at: string | null
          created_by: string | null
          division_id: string | null
          estimated_duration: number | null
          field_number: string | null
          game_date: string
          game_time: string
          game_type: string
          gamechanger_game_id: string | null
          gamechanger_url: string | null
          home_score: number | null
          home_team_id: string | null
          id: string
          last_synced_at: string | null
          notes: string | null
          notifications_sent: boolean | null
          reminder_1h_sent: boolean | null
          reminder_24h_sent: boolean | null
          rescheduled_from_date: string | null
          rescheduled_from_time: string | null
          status: string | null
          umpire_contact: string | null
          umpire_fee: number | null
          umpire_name: string | null
          updated_at: string | null
          venue_id: string | null
          weather_status: string | null
        }
        ComputedFields: never
        Insert: {
          away_score?: number | null
          away_team_id?: string | null
          cancellation_reason?: string | null
          created_at?: string | null
          created_by?: string | null
          division_id?: string | null
          estimated_duration?: number | null
          field_number?: string | null
          game_date: string
          game_time: string
          game_type: string
          gamechanger_game_id?: string | null
          gamechanger_url?: string | null
          home_score?: number | null
          home_team_id?: string | null
          id?: string
          last_synced_at?: string | null
          notes?: string | null
          notifications_sent?: boolean | null
          reminder_1h_sent?: boolean | null
          reminder_24h_sent?: boolean | null
          rescheduled_from_date?: string | null
          rescheduled_from_time?: string | null
          status?: string | null
          umpire_contact?: string | null
          umpire_fee?: number | null
          umpire_name?: string | null
          updated_at?: string | null
          venue_id?: string | null
          weather_status?: string | null
        }
        Update: {
          away_score?: number | null
          away_team_id?: string | null
          cancellation_reason?: string | null
          created_at?: string | null
          created_by?: string | null
          division_id?: string | null
          estimated_duration?: number | null
          field_number?: string | null
          game_date?: string
          game_time?: string
          game_type?: string
          gamechanger_game_id?: string | null
          gamechanger_url?: string | null
          home_score?: number | null
          home_team_id?: string | null
          id?: string
          last_synced_at?: string | null
          notes?: string | null
          notifications_sent?: boolean | null
          reminder_1h_sent?: boolean | null
          reminder_24h_sent?: boolean | null
          rescheduled_from_date?: string | null
          rescheduled_from_time?: string | null
          status?: string | null
          umpire_contact?: string | null
          umpire_fee?: number | null
          umpire_name?: string | null
          updated_at?: string | null
          venue_id?: string | null
          weather_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "games_away_team_id_fkey"
            columns: ["away_team_id"]
            isOneToOne: false
            referencedRelation: "team_roster_counts"
            referencedColumns: ["team_id"]
          },
          {
            foreignKeyName: "games_away_team_id_fkey"
            columns: ["away_team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "games_division_id_fkey"
            columns: ["division_id"]
            isOneToOne: false
            referencedRelation: "divisions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "games_home_team_id_fkey"
            columns: ["home_team_id"]
            isOneToOne: false
            referencedRelation: "team_roster_counts"
            referencedColumns: ["team_id"]
          },
          {
            foreignKeyName: "games_home_team_id_fkey"
            columns: ["home_team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "games_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      guardian_households: {
        Row: {
          created_at: string
          guardian_id: string
          household_id: string
          is_primary: boolean
          league_id: string
          receives_comms: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          guardian_id: string
          household_id: string
          is_primary?: boolean
          league_id?: string
          receives_comms?: boolean
        }
        Update: {
          created_at?: string
          guardian_id?: string
          household_id?: string
          is_primary?: boolean
          league_id?: string
          receives_comms?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "gh_league_guardian_fkey"
            columns: ["league_id", "guardian_id"]
            isOneToOne: false
            referencedRelation: "guardians"
            referencedColumns: ["league_id", "id"]
          },
          {
            foreignKeyName: "gh_league_household_fkey"
            columns: ["league_id", "household_id"]
            isOneToOne: false
            referencedRelation: "households"
            referencedColumns: ["league_id", "id"]
          },
          {
            foreignKeyName: "guardian_households_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
        ]
      }
      guardians: {
        Row: {
          auth_user_id: string | null
          contact_method: string
          created_at: string
          email: string | null
          first_name: string | null
          id: string
          last_name: string | null
          league_id: string
          legacy_player_guardian_id: string | null
          phone: string | null
          relationship: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_user_id?: string | null
          contact_method?: string
          created_at?: string
          email?: string | null
          first_name?: string | null
          id?: string
          last_name?: string | null
          league_id?: string
          legacy_player_guardian_id?: string | null
          phone?: string | null
          relationship?: string | null
          updated_at?: string
        }
        Update: {
          auth_user_id?: string | null
          contact_method?: string
          created_at?: string
          email?: string | null
          first_name?: string | null
          id?: string
          last_name?: string | null
          league_id?: string
          legacy_player_guardian_id?: string | null
          phone?: string | null
          relationship?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "guardians_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
        ]
      }
      household_players: {
        Row: {
          can_edit_medical: boolean
          created_at: string
          household_id: string
          league_id: string
          player_id: string
          role: string
          shares_contact: boolean
        }
        ComputedFields: never
        Insert: {
          can_edit_medical?: boolean
          created_at?: string
          household_id: string
          league_id?: string
          player_id: string
          role?: string
          shares_contact?: boolean
        }
        Update: {
          can_edit_medical?: boolean
          created_at?: string
          household_id?: string
          league_id?: string
          player_id?: string
          role?: string
          shares_contact?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "household_players_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hp_league_household_fkey"
            columns: ["league_id", "household_id"]
            isOneToOne: false
            referencedRelation: "households"
            referencedColumns: ["league_id", "id"]
          },
          {
            foreignKeyName: "hp_league_player_fkey"
            columns: ["league_id", "player_id"]
            isOneToOne: false
            referencedRelation: "league_players"
            referencedColumns: ["league_id", "player_id"]
          },
        ]
      }
      households: {
        Row: {
          address_line1: string | null
          address_line2: string | null
          city: string | null
          created_at: string
          d301_attestation_text: string | null
          d301_attested_at: string | null
          d301_attested_by: string | null
          id: string
          league_id: string
          name: string | null
          state: string | null
          updated_at: string
          zip_code: string | null
        }
        ComputedFields: never
        Insert: {
          address_line1?: string | null
          address_line2?: string | null
          city?: string | null
          created_at?: string
          d301_attestation_text?: string | null
          d301_attested_at?: string | null
          d301_attested_by?: string | null
          id?: string
          league_id?: string
          name?: string | null
          state?: string | null
          updated_at?: string
          zip_code?: string | null
        }
        Update: {
          address_line1?: string | null
          address_line2?: string | null
          city?: string | null
          created_at?: string
          d301_attestation_text?: string | null
          d301_attested_at?: string | null
          d301_attested_by?: string | null
          id?: string
          league_id?: string
          name?: string | null
          state?: string | null
          updated_at?: string
          zip_code?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "households_d301_attested_by_fkey"
            columns: ["d301_attested_by"]
            isOneToOne: false
            referencedRelation: "guardians"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "households_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
        ]
      }
      import_sc_teams: {
        Row: {
          allocated_players: number | null
          allocated_volunteers: number | null
          id: string
          imported_at: string
          league_id: string
          match_method: string | null
          matched_team_id: string | null
          review_note: string | null
          source: string
          source_division: string | null
          source_program: string | null
          source_team: string | null
          source_team_code: string | null
          unallocated_players: number | null
          unallocated_volunteers: number | null
        }
        ComputedFields: never
        Insert: {
          allocated_players?: number | null
          allocated_volunteers?: number | null
          id?: string
          imported_at?: string
          league_id?: string
          match_method?: string | null
          matched_team_id?: string | null
          review_note?: string | null
          source?: string
          source_division?: string | null
          source_program?: string | null
          source_team?: string | null
          source_team_code?: string | null
          unallocated_players?: number | null
          unallocated_volunteers?: number | null
        }
        Update: {
          allocated_players?: number | null
          allocated_volunteers?: number | null
          id?: string
          imported_at?: string
          league_id?: string
          match_method?: string | null
          matched_team_id?: string | null
          review_note?: string | null
          source?: string
          source_division?: string | null
          source_program?: string | null
          source_team?: string | null
          source_team_code?: string | null
          unallocated_players?: number | null
          unallocated_volunteers?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "import_sc_teams_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
        ]
      }
      import_sc_volunteers: {
        Row: {
          cell_phone: string | null
          city: string | null
          email: string | null
          first_name: string | null
          id: string
          imported_at: string
          last_name: string | null
          league_id: string
          match_method: string | null
          matched_coach_id: string | null
          phone: string | null
          postal_code: string | null
          review_note: string | null
          risk_status: string | null
          source: string
          source_division: string | null
          source_program: string | null
          source_role: string | null
          source_team: string | null
        }
        ComputedFields: never
        Insert: {
          cell_phone?: string | null
          city?: string | null
          email?: string | null
          first_name?: string | null
          id?: string
          imported_at?: string
          last_name?: string | null
          league_id?: string
          match_method?: string | null
          matched_coach_id?: string | null
          phone?: string | null
          postal_code?: string | null
          review_note?: string | null
          risk_status?: string | null
          source?: string
          source_division?: string | null
          source_program?: string | null
          source_role?: string | null
          source_team?: string | null
        }
        Update: {
          cell_phone?: string | null
          city?: string | null
          email?: string | null
          first_name?: string | null
          id?: string
          imported_at?: string
          last_name?: string | null
          league_id?: string
          match_method?: string | null
          matched_coach_id?: string | null
          phone?: string | null
          postal_code?: string | null
          review_note?: string | null
          risk_status?: string | null
          source?: string
          source_division?: string | null
          source_program?: string | null
          source_role?: string | null
          source_team?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "import_sc_volunteers_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
        ]
      }
      job_heartbeats: {
        Row: {
          detail: NonNullable<Json>
          id: string
          job_key: string
          league_id: string
          ok: boolean
          ran_at: string
        }
        ComputedFields: never
        Insert: {
          detail?: NonNullable<Json>
          id?: string
          job_key: string
          league_id?: string
          ok: boolean
          ran_at?: string
        }
        Update: {
          detail?: NonNullable<Json>
          id?: string
          job_key?: string
          league_id?: string
          ok?: boolean
          ran_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_heartbeats_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
        ]
      }
      league_events: {
        Row: {
          category: string
          created_at: string
          created_by: string | null
          description: string | null
          end_date: string | null
          event_date: string
          event_time: string | null
          event_type: string
          id: string
          location: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          end_date?: string | null
          event_date: string
          event_time?: string | null
          event_type?: string
          id?: string
          location?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          end_date?: string | null
          event_date?: string
          event_time?: string | null
          event_type?: string
          id?: string
          location?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      league_players: {
        Row: {
          created_at: string
          joined_at: string
          league_id: string
          left_at: string | null
          player_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          joined_at?: string
          league_id?: string
          left_at?: string | null
          player_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          joined_at?: string
          league_id?: string
          left_at?: string | null
          player_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "league_players_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "league_players_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "league_players_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "v_player_current"
            referencedColumns: ["player_id"]
          },
        ]
      }
      leagues: {
        Row: {
          active: boolean
          created_at: string
          id: string
          ihtt_includes_in_house: boolean
          logo_url: string | null
          name: string
          primary_color: string | null
          reply_to_address: string | null
          sending_domain: string | null
          sending_from_address: string | null
          sending_from_name: string | null
          slug: string
          timezone: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          ihtt_includes_in_house?: boolean
          logo_url?: string | null
          name: string
          primary_color?: string | null
          reply_to_address?: string | null
          sending_domain?: string | null
          sending_from_address?: string | null
          sending_from_name?: string | null
          slug: string
          timezone?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          ihtt_includes_in_house?: boolean
          logo_url?: string | null
          name?: string
          primary_color?: string | null
          reply_to_address?: string | null
          sending_domain?: string | null
          sending_from_address?: string | null
          sending_from_name?: string | null
          slug?: string
          timezone?: string
        }
        Relationships: []
      }
      ledger_period_closes: {
        Row: {
          closed_at: string
          closed_by: string | null
          id: string
          league_id: string
          period: string
          snapshot: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          closed_at?: string
          closed_by?: string | null
          id?: string
          league_id?: string
          period: string
          snapshot: NonNullable<Json>
        }
        Update: {
          closed_at?: string
          closed_by?: string | null
          id?: string
          league_id?: string
          period?: string
          snapshot?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "ledger_period_closes_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
        ]
      }
      message_templates: {
        Row: {
          active: boolean | null
          body: string
          category: string | null
          channel: Database["public"]["Enums"]["notification_channel"]
          created_at: string | null
          created_by: string | null
          id: string
          key: string | null
          league_id: string | null
          name: string
          priority: Database["public"]["Enums"]["notification_priority"]
          subject: string
          updated_at: string | null
          variables: Json | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          body: string
          category?: string | null
          channel?: Database["public"]["Enums"]["notification_channel"]
          created_at?: string | null
          created_by?: string | null
          id?: string
          key?: string | null
          league_id?: string | null
          name: string
          priority?: Database["public"]["Enums"]["notification_priority"]
          subject: string
          updated_at?: string | null
          variables?: Json | null
        }
        Update: {
          active?: boolean | null
          body?: string
          category?: string | null
          channel?: Database["public"]["Enums"]["notification_channel"]
          created_at?: string | null
          created_by?: string | null
          id?: string
          key?: string | null
          league_id?: string | null
          name?: string
          priority?: Database["public"]["Enums"]["notification_priority"]
          subject?: string
          updated_at?: string | null
          variables?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "message_templates_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
        ]
      }
      messages_sent: {
        Row: {
          body: string
          created_at: string | null
          delivered_count: number | null
          delivery_method: string | null
          error_message: string | null
          failed_count: number | null
          id: string
          opened_count: number | null
          recipient_emails: Json | null
          recipient_ids: Json | null
          recipient_type: string
          sent_at: string | null
          sent_by: string | null
          status: string | null
          subject: string
          template_id: string | null
          total_recipients: number | null
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string | null
          delivered_count?: number | null
          delivery_method?: string | null
          error_message?: string | null
          failed_count?: number | null
          id?: string
          opened_count?: number | null
          recipient_emails?: Json | null
          recipient_ids?: Json | null
          recipient_type: string
          sent_at?: string | null
          sent_by?: string | null
          status?: string | null
          subject: string
          template_id?: string | null
          total_recipients?: number | null
        }
        Update: {
          body?: string
          created_at?: string | null
          delivered_count?: number | null
          delivery_method?: string | null
          error_message?: string | null
          failed_count?: number | null
          id?: string
          opened_count?: number | null
          recipient_emails?: Json | null
          recipient_ids?: Json | null
          recipient_type?: string
          sent_at?: string | null
          sent_by?: string | null
          status?: string | null
          subject?: string
          template_id?: string | null
          total_recipients?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "messages_sent_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "message_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      mfa_email_challenges: {
        Row: {
          code_hash: string
          consumed_at: string | null
          created_at: string
          expires_at: string
          id: string
          league_id: string
          superseded_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          code_hash: string
          consumed_at?: string | null
          created_at?: string
          expires_at: string
          id?: string
          league_id: string
          superseded_at?: string | null
          user_id: string
        }
        Update: {
          code_hash?: string
          consumed_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          league_id?: string
          superseded_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mfa_email_challenges_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
        ]
      }
      mfa_email_lockouts: {
        Row: {
          failed_count: number
          first_failed_at: string | null
          league_id: string
          locked_until: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          failed_count?: number
          first_failed_at?: string | null
          league_id: string
          locked_until?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          failed_count?: number
          first_failed_at?: string | null
          league_id?: string
          locked_until?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mfa_email_lockouts_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
        ]
      }
      mfa_trusted_devices: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          last_used_at: string | null
          league_id: string
          revoked_at: string | null
          token_hash: string
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at: string
          id?: string
          last_used_at?: string | null
          league_id: string
          revoked_at?: string | null
          token_hash: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          id?: string
          last_used_at?: string | null
          league_id?: string
          revoked_at?: string | null
          token_hash?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mfa_trusted_devices_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
        ]
      }
      mfa_verified_sessions: {
        Row: {
          expires_at: string
          league_id: string
          method: string
          session_id: string
          user_id: string
          verified_at: string
        }
        ComputedFields: never
        Insert: {
          expires_at: string
          league_id: string
          method: string
          session_id: string
          user_id: string
          verified_at?: string
        }
        Update: {
          expires_at?: string
          league_id?: string
          method?: string
          session_id?: string
          user_id?: string
          verified_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "mfa_verified_sessions_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_configs: {
        Row: {
          active: boolean | null
          created_at: string | null
          event_type: string
          id: string
          name: string
          template_id: string | null
          timing_offset_hours: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          created_at?: string | null
          event_type: string
          id?: string
          name: string
          template_id?: string | null
          timing_offset_hours?: number | null
          updated_at?: string | null
        }
        Update: {
          active?: boolean | null
          created_at?: string | null
          event_type?: string
          id?: string
          name?: string
          template_id?: string | null
          timing_offset_hours?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notification_configs_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "message_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_queue: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          audience_description: string | null
          body_markdown: string | null
          created_at: string
          created_by: string | null
          dedupe_key: string | null
          error_message: string | null
          event_key: string
          id: string
          league_id: string
          payload: NonNullable<Json>
          priority: Database["public"]["Enums"]["notification_priority"]
          requires_approval: boolean
          scheduled_for: string | null
          sent_at: string | null
          status: Database["public"]["Enums"]["notification_status"]
          subject: string | null
          template_key: string | null
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          audience_description?: string | null
          body_markdown?: string | null
          created_at?: string
          created_by?: string | null
          dedupe_key?: string | null
          error_message?: string | null
          event_key: string
          id?: string
          league_id?: string
          payload?: NonNullable<Json>
          priority?: Database["public"]["Enums"]["notification_priority"]
          requires_approval?: boolean
          scheduled_for?: string | null
          sent_at?: string | null
          status?: Database["public"]["Enums"]["notification_status"]
          subject?: string | null
          template_key?: string | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          audience_description?: string | null
          body_markdown?: string | null
          created_at?: string
          created_by?: string | null
          dedupe_key?: string | null
          error_message?: string | null
          event_key?: string
          id?: string
          league_id?: string
          payload?: NonNullable<Json>
          priority?: Database["public"]["Enums"]["notification_priority"]
          requires_approval?: boolean
          scheduled_for?: string | null
          sent_at?: string | null
          status?: Database["public"]["Enums"]["notification_status"]
          subject?: string | null
          template_key?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notification_queue_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_recipients: {
        Row: {
          address: string
          bounced_at: string | null
          channel: Database["public"]["Enums"]["notification_channel"]
          created_at: string
          delivered_at: string | null
          failure_reason: string | null
          guardian_id: string | null
          household_id: string | null
          id: string
          league_id: string
          opened_at: string | null
          provider_message_id: string | null
          queue_id: string
          sent_at: string | null
          status: Database["public"]["Enums"]["delivery_status"]
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          address: string
          bounced_at?: string | null
          channel?: Database["public"]["Enums"]["notification_channel"]
          created_at?: string
          delivered_at?: string | null
          failure_reason?: string | null
          guardian_id?: string | null
          household_id?: string | null
          id?: string
          league_id?: string
          opened_at?: string | null
          provider_message_id?: string | null
          queue_id: string
          sent_at?: string | null
          status?: Database["public"]["Enums"]["delivery_status"]
          user_id?: string | null
        }
        Update: {
          address?: string
          bounced_at?: string | null
          channel?: Database["public"]["Enums"]["notification_channel"]
          created_at?: string
          delivered_at?: string | null
          failure_reason?: string | null
          guardian_id?: string | null
          household_id?: string | null
          id?: string
          league_id?: string
          opened_at?: string | null
          provider_message_id?: string | null
          queue_id?: string
          sent_at?: string | null
          status?: Database["public"]["Enums"]["delivery_status"]
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notification_recipients_guardian_id_fkey"
            columns: ["guardian_id"]
            isOneToOne: false
            referencedRelation: "guardians"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notification_recipients_household_id_fkey"
            columns: ["household_id"]
            isOneToOne: false
            referencedRelation: "households"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notification_recipients_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notification_recipients_queue_id_fkey"
            columns: ["queue_id"]
            isOneToOne: false
            referencedRelation: "notification_queue"
            referencedColumns: ["id"]
          },
        ]
      }
      page_visibility: {
        Row: {
          hidden_at: string | null
          hidden_by: string | null
          hidden_message: string | null
          id: string
          is_visible: boolean
          page_label: string
          page_slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          hidden_at?: string | null
          hidden_by?: string | null
          hidden_message?: string | null
          id?: string
          is_visible?: boolean
          page_label: string
          page_slug: string
          updated_at?: string
        }
        Update: {
          hidden_at?: string | null
          hidden_by?: string | null
          hidden_message?: string | null
          id?: string
          is_visible?: boolean
          page_label?: string
          page_slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      payment_expectations: {
        Row: {
          amount: number
          cancelled_at: string | null
          cart_id: string
          created_at: string
          created_by: string | null
          due_on: string
          household_id: string
          id: string
          kind: string
          league_id: string
          reference_code: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          cancelled_at?: string | null
          cart_id: string
          created_at?: string
          created_by?: string | null
          due_on: string
          household_id: string
          id?: string
          kind: string
          league_id?: string
          reference_code: string
        }
        Update: {
          amount?: number
          cancelled_at?: string | null
          cart_id?: string
          created_at?: string
          created_by?: string | null
          due_on?: string
          household_id?: string
          id?: string
          kind?: string
          league_id?: string
          reference_code?: string
        }
        Relationships: [
          {
            foreignKeyName: "payment_expectations_cart_id_fkey"
            columns: ["cart_id"]
            isOneToOne: false
            referencedRelation: "carts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_expectations_household_id_fkey"
            columns: ["household_id"]
            isOneToOne: false
            referencedRelation: "households"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_expectations_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          amount: number
          cart_id: string | null
          created_at: string
          currency: string
          household_id: string | null
          id: string
          kind: string
          league_id: string
          livemode: boolean
          method: string | null
          note: string | null
          occurred_at: string
          provider: string
          provider_payment_id: string
          raw: Json | null
          recorded_by: string | null
          registration_ids: string[]
          related_payment_id: string | null
          revenue_class: string
          status: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          cart_id?: string | null
          created_at?: string
          currency?: string
          household_id?: string | null
          id?: string
          kind: string
          league_id?: string
          livemode?: boolean
          method?: string | null
          note?: string | null
          occurred_at?: string
          provider: string
          provider_payment_id: string
          raw?: Json | null
          recorded_by?: string | null
          registration_ids?: string[]
          related_payment_id?: string | null
          revenue_class?: string
          status: string
        }
        Update: {
          amount?: number
          cart_id?: string | null
          created_at?: string
          currency?: string
          household_id?: string | null
          id?: string
          kind?: string
          league_id?: string
          livemode?: boolean
          method?: string | null
          note?: string | null
          occurred_at?: string
          provider?: string
          provider_payment_id?: string
          raw?: Json | null
          recorded_by?: string | null
          registration_ids?: string[]
          related_payment_id?: string | null
          revenue_class?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "payments_cart_id_fkey"
            columns: ["cart_id"]
            isOneToOne: false
            referencedRelation: "carts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_household_id_fkey"
            columns: ["household_id"]
            isOneToOne: false
            referencedRelation: "households"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
        ]
      }
      placement_reviews: {
        Row: {
          age_division_id: string | null
          created_at: string
          created_by: string | null
          grade: number | null
          grade_division_id: string | null
          id: string
          league_age: number | null
          league_id: string
          player_id: string
          program_id: string
          reason: string
          registration_id: string
          resolution_division_id: string | null
          resolved_at: string | null
          resolved_by: string | null
          season_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          age_division_id?: string | null
          created_at?: string
          created_by?: string | null
          grade?: number | null
          grade_division_id?: string | null
          id?: string
          league_age?: number | null
          league_id?: string
          player_id: string
          program_id: string
          reason: string
          registration_id: string
          resolution_division_id?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          season_id: string
          status?: string
        }
        Update: {
          age_division_id?: string | null
          created_at?: string
          created_by?: string | null
          grade?: number | null
          grade_division_id?: string | null
          id?: string
          league_age?: number | null
          league_id?: string
          player_id?: string
          program_id?: string
          reason?: string
          registration_id?: string
          resolution_division_id?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          season_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "placement_reviews_age_division_id_fkey"
            columns: ["age_division_id"]
            isOneToOne: false
            referencedRelation: "divisions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "placement_reviews_grade_division_id_fkey"
            columns: ["grade_division_id"]
            isOneToOne: false
            referencedRelation: "divisions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "placement_reviews_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "placement_reviews_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "placement_reviews_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "v_player_current"
            referencedColumns: ["player_id"]
          },
          {
            foreignKeyName: "placement_reviews_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "placement_reviews_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "registrations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "placement_reviews_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "roster_eligible"
            referencedColumns: ["registration_id"]
          },
          {
            foreignKeyName: "placement_reviews_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "v_player_current"
            referencedColumns: ["registration_id"]
          },
          {
            foreignKeyName: "placement_reviews_resolution_division_id_fkey"
            columns: ["resolution_division_id"]
            isOneToOne: false
            referencedRelation: "divisions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "placement_reviews_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      platform_feedback: {
        Row: {
          admin_notes: string | null
          created_at: string
          description: string
          feature_module: string | null
          feedback_type: string
          id: string
          priority: string | null
          prompt_generated_at: string | null
          rating: number | null
          recommended_prompt: string | null
          screenshot_url: string | null
          source_module: string | null
          source_page: string | null
          status: string
          subject: string
          submitter_email: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          created_at?: string
          description: string
          feature_module?: string | null
          feedback_type: string
          id?: string
          priority?: string | null
          prompt_generated_at?: string | null
          rating?: number | null
          recommended_prompt?: string | null
          screenshot_url?: string | null
          source_module?: string | null
          source_page?: string | null
          status?: string
          subject: string
          submitter_email?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          admin_notes?: string | null
          created_at?: string
          description?: string
          feature_module?: string | null
          feedback_type?: string
          id?: string
          priority?: string | null
          prompt_generated_at?: string | null
          rating?: number | null
          recommended_prompt?: string | null
          screenshot_url?: string | null
          source_module?: string | null
          source_page?: string | null
          status?: string
          subject?: string
          submitter_email?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      player_aliases: {
        Row: {
          external_id: string
          external_name: string | null
          first_seen_at: string
          id: string
          last_seen_at: string
          league_id: string
          player_id: string | null
          source: string
        }
        ComputedFields: never
        Insert: {
          external_id: string
          external_name?: string | null
          first_seen_at?: string
          id?: string
          last_seen_at?: string
          league_id?: string
          player_id?: string | null
          source: string
        }
        Update: {
          external_id?: string
          external_name?: string | null
          first_seen_at?: string
          id?: string
          last_seen_at?: string
          league_id?: string
          player_id?: string | null
          source?: string
        }
        Relationships: [
          {
            foreignKeyName: "player_aliases_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "player_aliases_league_player_fk"
            columns: ["league_id", "player_id"]
            isOneToOne: false
            referencedRelation: "league_players"
            referencedColumns: ["league_id", "player_id"]
          },
        ]
      }
      player_data_access_log: {
        Row: {
          access_type: string
          accessed_by: string
          accessed_by_email: string
          accessed_fields: Json | null
          created_at: string
          id: string
          ip_address: string | null
          player_id: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          access_type: string
          accessed_by: string
          accessed_by_email: string
          accessed_fields?: Json | null
          created_at?: string
          id?: string
          ip_address?: string | null
          player_id: string
          user_agent?: string | null
        }
        Update: {
          access_type?: string
          accessed_by?: string
          accessed_by_email?: string
          accessed_fields?: Json | null
          created_at?: string
          id?: string
          ip_address?: string | null
          player_id?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "player_data_access_log_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "player_data_access_log_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "v_player_current"
            referencedColumns: ["player_id"]
          },
        ]
      }
      player_documents: {
        Row: {
          created_at: string
          doc_type: string
          expires_at: string | null
          id: string
          league_id: string
          player_id: string
          season_id: string | null
          storage_path: string | null
          uploaded_at: string
          uploaded_by: string | null
          verified_at: string | null
          verified_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          doc_type: string
          expires_at?: string | null
          id?: string
          league_id?: string
          player_id: string
          season_id?: string | null
          storage_path?: string | null
          uploaded_at?: string
          uploaded_by?: string | null
          verified_at?: string | null
          verified_by?: string | null
        }
        Update: {
          created_at?: string
          doc_type?: string
          expires_at?: string | null
          id?: string
          league_id?: string
          player_id?: string
          season_id?: string | null
          storage_path?: string | null
          uploaded_at?: string
          uploaded_by?: string | null
          verified_at?: string | null
          verified_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "player_documents_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "player_documents_league_player_fk"
            columns: ["league_id", "player_id"]
            isOneToOne: false
            referencedRelation: "league_players"
            referencedColumns: ["league_id", "player_id"]
          },
          {
            foreignKeyName: "player_documents_league_season_fk"
            columns: ["league_id", "season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["league_id", "id"]
          },
        ]
      }
      player_medical: {
        Row: {
          allergies: string | null
          conditions: string | null
          league_id: string
          medications: string | null
          notes: string | null
          player_id: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          allergies?: string | null
          conditions?: string | null
          league_id?: string
          medications?: string | null
          notes?: string | null
          player_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          allergies?: string | null
          conditions?: string | null
          league_id?: string
          medications?: string | null
          notes?: string | null
          player_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "player_medical_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pm_league_player_fkey"
            columns: ["league_id", "player_id"]
            isOneToOne: false
            referencedRelation: "league_players"
            referencedColumns: ["league_id", "player_id"]
          },
        ]
      }
      player_notes: {
        Row: {
          author_id: string
          body: string
          created_at: string
          id: string
          league_id: string
          player_id: string
          season_id: string | null
          updated_at: string
          visibility: string
        }
        ComputedFields: never
        Insert: {
          author_id?: string
          body: string
          created_at?: string
          id?: string
          league_id?: string
          player_id: string
          season_id?: string | null
          updated_at?: string
          visibility?: string
        }
        Update: {
          author_id?: string
          body?: string
          created_at?: string
          id?: string
          league_id?: string
          player_id?: string
          season_id?: string | null
          updated_at?: string
          visibility?: string
        }
        Relationships: [
          {
            foreignKeyName: "player_notes_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "player_notes_league_player_fk"
            columns: ["league_id", "player_id"]
            isOneToOne: false
            referencedRelation: "league_players"
            referencedColumns: ["league_id", "player_id"]
          },
          {
            foreignKeyName: "player_notes_league_season_fk"
            columns: ["league_id", "season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["league_id", "id"]
          },
        ]
      }
      players: {
        Row: {
          address_line1: string | null
          address_line2: string | null
          age_at_registration: number | null
          allergies: string | null
          amount_due: number | null
          amount_paid: number | null
          assigned_date: string | null
          city: string | null
          created_at: string | null
          created_by: string | null
          date_of_birth: string
          division_id: string | null
          emergency_contact_name: string | null
          emergency_contact_phone: string | null
          emergency_contact_relationship: string | null
          first_name: string
          gender: string | null
          id: string
          jersey_number: string | null
          jersey_size: string | null
          last_name: string
          medical_notes: string | null
          parent_email: string
          parent_first_name: string
          parent_guardian_name: string
          parent_last_name: string
          parent_phone: string
          parent_relationship: string | null
          payment_date: string | null
          payment_method: string | null
          payment_notes: string | null
          payment_status: string | null
          preferred_name: string | null
          previous_divisions_played: string | null
          previous_experience: boolean | null
          program_id: string | null
          registration_date: string | null
          school: string | null
          skill_level: string | null
          special_requests: string | null
          state: string | null
          status: string | null
          team_id: string | null
          team_name: string | null
          updated_at: string | null
          zip_code: string | null
        }
        ComputedFields: never
        Insert: {
          address_line1?: string | null
          address_line2?: string | null
          age_at_registration?: number | null
          allergies?: string | null
          amount_due?: number | null
          amount_paid?: number | null
          assigned_date?: string | null
          city?: string | null
          created_at?: string | null
          created_by?: string | null
          date_of_birth: string
          division_id?: string | null
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          emergency_contact_relationship?: string | null
          first_name: string
          gender?: string | null
          id?: string
          jersey_number?: string | null
          jersey_size?: string | null
          last_name: string
          medical_notes?: string | null
          parent_email: string
          parent_first_name: string
          parent_guardian_name: string
          parent_last_name: string
          parent_phone: string
          parent_relationship?: string | null
          payment_date?: string | null
          payment_method?: string | null
          payment_notes?: string | null
          payment_status?: string | null
          preferred_name?: string | null
          previous_divisions_played?: string | null
          previous_experience?: boolean | null
          program_id?: string | null
          registration_date?: string | null
          school?: string | null
          skill_level?: string | null
          special_requests?: string | null
          state?: string | null
          status?: string | null
          team_id?: string | null
          team_name?: string | null
          updated_at?: string | null
          zip_code?: string | null
        }
        Update: {
          address_line1?: string | null
          address_line2?: string | null
          age_at_registration?: number | null
          allergies?: string | null
          amount_due?: number | null
          amount_paid?: number | null
          assigned_date?: string | null
          city?: string | null
          created_at?: string | null
          created_by?: string | null
          date_of_birth?: string
          division_id?: string | null
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          emergency_contact_relationship?: string | null
          first_name?: string
          gender?: string | null
          id?: string
          jersey_number?: string | null
          jersey_size?: string | null
          last_name?: string
          medical_notes?: string | null
          parent_email?: string
          parent_first_name?: string
          parent_guardian_name?: string
          parent_last_name?: string
          parent_phone?: string
          parent_relationship?: string | null
          payment_date?: string | null
          payment_method?: string | null
          payment_notes?: string | null
          payment_status?: string | null
          preferred_name?: string | null
          previous_divisions_played?: string | null
          previous_experience?: boolean | null
          program_id?: string | null
          registration_date?: string | null
          school?: string | null
          skill_level?: string | null
          special_requests?: string | null
          state?: string | null
          status?: string | null
          team_id?: string | null
          team_name?: string | null
          updated_at?: string | null
          zip_code?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_players_team"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "team_roster_counts"
            referencedColumns: ["team_id"]
          },
          {
            foreignKeyName: "fk_players_team"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "players_division_id_fkey"
            columns: ["division_id"]
            isOneToOne: false
            referencedRelation: "divisions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "players_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      practices: {
        Row: {
          attendance_count: number | null
          attendance_notes: string | null
          cancellation_reason: string | null
          created_at: string | null
          end_time: string
          field_number: string | null
          id: string
          notes: string | null
          practice_date: string
          practice_type: string | null
          start_time: string
          status: string | null
          team_id: string
          updated_at: string | null
          venue_id: string | null
        }
        ComputedFields: never
        Insert: {
          attendance_count?: number | null
          attendance_notes?: string | null
          cancellation_reason?: string | null
          created_at?: string | null
          end_time: string
          field_number?: string | null
          id?: string
          notes?: string | null
          practice_date: string
          practice_type?: string | null
          start_time: string
          status?: string | null
          team_id: string
          updated_at?: string | null
          venue_id?: string | null
        }
        Update: {
          attendance_count?: number | null
          attendance_notes?: string | null
          cancellation_reason?: string | null
          created_at?: string | null
          end_time?: string
          field_number?: string | null
          id?: string
          notes?: string | null
          practice_date?: string
          practice_type?: string | null
          start_time?: string
          status?: string | null
          team_id?: string
          updated_at?: string | null
          venue_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "practices_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "team_roster_counts"
            referencedColumns: ["team_id"]
          },
          {
            foreignKeyName: "practices_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "practices_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string | null
          email: string
          id: string
          last_sign_in_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          email: string
          id: string
          last_sign_in_at?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          email?: string
          id?: string
          last_sign_in_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      programs: {
        Row: {
          coach_registration_url: string | null
          created_at: string | null
          id: string
          league_id: string
          name: string
          overview: string | null
          registration_open: boolean | null
          registration_url: string | null
          season_end: string | null
          season_id: string | null
          season_start: string | null
          tryout_registration_url: string | null
          type: Database["public"]["Enums"]["program_type"]
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          coach_registration_url?: string | null
          created_at?: string | null
          id?: string
          league_id?: string
          name: string
          overview?: string | null
          registration_open?: boolean | null
          registration_url?: string | null
          season_end?: string | null
          season_id?: string | null
          season_start?: string | null
          tryout_registration_url?: string | null
          type: Database["public"]["Enums"]["program_type"]
          updated_at?: string | null
        }
        Update: {
          coach_registration_url?: string | null
          created_at?: string | null
          id?: string
          league_id?: string
          name?: string
          overview?: string | null
          registration_open?: boolean | null
          registration_url?: string | null
          season_end?: string | null
          season_id?: string | null
          season_start?: string | null
          tryout_registration_url?: string | null
          type?: Database["public"]["Enums"]["program_type"]
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "programs_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "programs_league_season_fkey"
            columns: ["league_id", "season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["league_id", "id"]
          },
        ]
      }
      registration_code_uses: {
        Row: {
          code_id: string
          discount_applied: number | null
          final_amount: number | null
          id: string
          original_amount: number | null
          player_id: string | null
          used_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          code_id: string
          discount_applied?: number | null
          final_amount?: number | null
          id?: string
          original_amount?: number | null
          player_id?: string | null
          used_at?: string
          user_id?: string | null
        }
        Update: {
          code_id?: string
          discount_applied?: number | null
          final_amount?: number | null
          id?: string
          original_amount?: number | null
          player_id?: string | null
          used_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "registration_code_uses_code_id_fkey"
            columns: ["code_id"]
            isOneToOne: false
            referencedRelation: "registration_codes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "registration_code_uses_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "registration_code_uses_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "v_player_current"
            referencedColumns: ["player_id"]
          },
        ]
      }
      registration_codes: {
        Row: {
          code: string
          created_at: string
          created_by: string | null
          current_uses: number
          description: string | null
          discount_type: string
          discount_value: number
          division_id: string | null
          id: string
          is_active: boolean
          max_uses: number | null
          program_id: string | null
          updated_at: string
          valid_from: string
          valid_until: string | null
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          created_by?: string | null
          current_uses?: number
          description?: string | null
          discount_type: string
          discount_value?: number
          division_id?: string | null
          id?: string
          is_active?: boolean
          max_uses?: number | null
          program_id?: string | null
          updated_at?: string
          valid_from?: string
          valid_until?: string | null
        }
        Update: {
          code?: string
          created_at?: string
          created_by?: string | null
          current_uses?: number
          description?: string | null
          discount_type?: string
          discount_value?: number
          division_id?: string | null
          id?: string
          is_active?: boolean
          max_uses?: number | null
          program_id?: string | null
          updated_at?: string
          valid_from?: string
          valid_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "registration_codes_division_id_fkey"
            columns: ["division_id"]
            isOneToOne: false
            referencedRelation: "divisions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "registration_codes_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      registration_forms: {
        Row: {
          attestation_text: string | null
          attested: boolean
          created_by: string
          form_document_id: string
          form_key: string
          form_version: number
          guardian_id: string
          id: string
          ip_address: string | null
          league_id: string
          locale: string | null
          photo_release_consent: boolean | null
          registration_id: string
          signed_at: string
          typed_name: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          attestation_text?: string | null
          attested?: boolean
          created_by: string
          form_document_id: string
          form_key: string
          form_version: number
          guardian_id: string
          id?: string
          ip_address?: string | null
          league_id?: string
          locale?: string | null
          photo_release_consent?: boolean | null
          registration_id: string
          signed_at?: string
          typed_name?: string | null
          user_agent?: string | null
        }
        Update: {
          attestation_text?: string | null
          attested?: boolean
          created_by?: string
          form_document_id?: string
          form_key?: string
          form_version?: number
          guardian_id?: string
          id?: string
          ip_address?: string | null
          league_id?: string
          locale?: string | null
          photo_release_consent?: boolean | null
          registration_id?: string
          signed_at?: string
          typed_name?: string | null
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "registration_forms_form_document_id_fkey"
            columns: ["form_document_id"]
            isOneToOne: false
            referencedRelation: "form_documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "registration_forms_guardian_id_fkey"
            columns: ["guardian_id"]
            isOneToOne: false
            referencedRelation: "guardians"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "registration_forms_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "registration_forms_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "registrations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "registration_forms_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "roster_eligible"
            referencedColumns: ["registration_id"]
          },
          {
            foreignKeyName: "registration_forms_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "v_player_current"
            referencedColumns: ["registration_id"]
          },
        ]
      }
      registration_submissions: {
        Row: {
          admin_notes: string | null
          birth_certificate_uploaded: boolean | null
          birth_certificate_url: string | null
          created_at: string | null
          form_data: Json | null
          id: string
          ip_address: string | null
          player_id: string | null
          program_id: string | null
          proof_of_residency_uploaded: boolean | null
          proof_of_residency_url: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string | null
          submission_date: string | null
          updated_at: string | null
          user_agent: string | null
          waiver_date: string | null
          waiver_signature: string | null
          waiver_signed_by: string | null
          waivers_signed: boolean | null
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          birth_certificate_uploaded?: boolean | null
          birth_certificate_url?: string | null
          created_at?: string | null
          form_data?: Json | null
          id?: string
          ip_address?: string | null
          player_id?: string | null
          program_id?: string | null
          proof_of_residency_uploaded?: boolean | null
          proof_of_residency_url?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string | null
          submission_date?: string | null
          updated_at?: string | null
          user_agent?: string | null
          waiver_date?: string | null
          waiver_signature?: string | null
          waiver_signed_by?: string | null
          waivers_signed?: boolean | null
        }
        Update: {
          admin_notes?: string | null
          birth_certificate_uploaded?: boolean | null
          birth_certificate_url?: string | null
          created_at?: string | null
          form_data?: Json | null
          id?: string
          ip_address?: string | null
          player_id?: string | null
          program_id?: string | null
          proof_of_residency_uploaded?: boolean | null
          proof_of_residency_url?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string | null
          submission_date?: string | null
          updated_at?: string | null
          user_agent?: string | null
          waiver_date?: string | null
          waiver_signature?: string | null
          waiver_signed_by?: string | null
          waivers_signed?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "registration_submissions_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "registration_submissions_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "v_player_current"
            referencedColumns: ["player_id"]
          },
          {
            foreignKeyName: "registration_submissions_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      registrations: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          baseball_age: number | null
          checkout_id: string | null
          created_at: string
          division_id: string | null
          external_id: string | null
          grade_at_registration: number | null
          hold_reason: string | null
          id: string
          jersey_size: string | null
          kind: string
          league_id: string
          lifecycle: string
          notes: string | null
          offer: string
          on_hold_until: string | null
          payment: string
          player_id: string
          program_id: string | null
          season_id: string
          seat: string
          skill_level: string | null
          source: string | null
          special_requests: string | null
          submitted_at: string | null
          updated_at: string
          waiver_status: string | null
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          baseball_age?: number | null
          checkout_id?: string | null
          created_at?: string
          division_id?: string | null
          external_id?: string | null
          grade_at_registration?: number | null
          hold_reason?: string | null
          id?: string
          jersey_size?: string | null
          kind?: string
          league_id?: string
          lifecycle?: string
          notes?: string | null
          offer?: string
          on_hold_until?: string | null
          payment?: string
          player_id: string
          program_id?: string | null
          season_id: string
          seat?: string
          skill_level?: string | null
          source?: string | null
          special_requests?: string | null
          submitted_at?: string | null
          updated_at?: string
          waiver_status?: string | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          baseball_age?: number | null
          checkout_id?: string | null
          created_at?: string
          division_id?: string | null
          external_id?: string | null
          grade_at_registration?: number | null
          hold_reason?: string | null
          id?: string
          jersey_size?: string | null
          kind?: string
          league_id?: string
          lifecycle?: string
          notes?: string | null
          offer?: string
          on_hold_until?: string | null
          payment?: string
          player_id?: string
          program_id?: string | null
          season_id?: string
          seat?: string
          skill_level?: string | null
          source?: string | null
          special_requests?: string | null
          submitted_at?: string | null
          updated_at?: string
          waiver_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "registrations_league_division_fkey"
            columns: ["league_id", "division_id"]
            isOneToOne: false
            referencedRelation: "divisions"
            referencedColumns: ["league_id", "id"]
          },
          {
            foreignKeyName: "registrations_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "registrations_league_player_fkey"
            columns: ["league_id", "player_id"]
            isOneToOne: false
            referencedRelation: "league_players"
            referencedColumns: ["league_id", "player_id"]
          },
          {
            foreignKeyName: "registrations_league_program_fkey"
            columns: ["league_id", "program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["league_id", "id"]
          },
          {
            foreignKeyName: "registrations_league_season_fkey"
            columns: ["league_id", "season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["league_id", "id"]
          },
        ]
      }
      resources: {
        Row: {
          age_group: string | null
          category: Database["public"]["Enums"]["resource_category"]
          created_at: string | null
          created_by: string | null
          description: string | null
          file_url: string | null
          id: string
          tags: string[] | null
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          age_group?: string | null
          category: Database["public"]["Enums"]["resource_category"]
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          file_url?: string | null
          id?: string
          tags?: string[] | null
          title: string
          updated_at?: string | null
        }
        Update: {
          age_group?: string | null
          category?: Database["public"]["Enums"]["resource_category"]
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          file_url?: string | null
          id?: string
          tags?: string[] | null
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      role_requests: {
        Row: {
          id: string
          reason: string | null
          requested_at: string
          requested_role: Database["public"]["Enums"]["app_role"]
          reviewed_at: string | null
          reviewed_by: string | null
          reviewer_notes: string | null
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          reason?: string | null
          requested_at?: string
          requested_role: Database["public"]["Enums"]["app_role"]
          reviewed_at?: string | null
          reviewed_by?: string | null
          reviewer_notes?: string | null
          status?: string
          user_id: string
        }
        Update: {
          id?: string
          reason?: string | null
          requested_at?: string
          requested_role?: Database["public"]["Enums"]["app_role"]
          reviewed_at?: string | null
          reviewed_by?: string | null
          reviewer_notes?: string | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      rules_policies: {
        Row: {
          additional_rules: Json | null
          applies_to_all: boolean | null
          batting_rules: string | null
          created_at: string | null
          division_id: string | null
          equipment_requirements: string | null
          game_length: string | null
          id: string
          pitching_rules: string | null
          safety_rules: string | null
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          additional_rules?: Json | null
          applies_to_all?: boolean | null
          batting_rules?: string | null
          created_at?: string | null
          division_id?: string | null
          equipment_requirements?: string | null
          game_length?: string | null
          id?: string
          pitching_rules?: string | null
          safety_rules?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          additional_rules?: Json | null
          applies_to_all?: boolean | null
          batting_rules?: string | null
          created_at?: string | null
          division_id?: string | null
          equipment_requirements?: string | null
          game_length?: string | null
          id?: string
          pitching_rules?: string | null
          safety_rules?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_rules_division"
            columns: ["division_id"]
            isOneToOne: false
            referencedRelation: "divisions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rules_policies_division_id_fkey"
            columns: ["division_id"]
            isOneToOne: false
            referencedRelation: "divisions"
            referencedColumns: ["id"]
          },
        ]
      }
      season_settings: {
        Row: {
          confirmed_at: string | null
          created_at: string
          early_bird_amount: number
          early_bird_ends_on: string | null
          id: string
          ihtt_also_pays_in_house: boolean
          late_fee_amount: number
          league_id: string
          season_id: string
          seat_hold_minutes: number
          sibling_amount: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          confirmed_at?: string | null
          created_at?: string
          early_bird_amount?: number
          early_bird_ends_on?: string | null
          id?: string
          ihtt_also_pays_in_house?: boolean
          late_fee_amount?: number
          league_id?: string
          season_id: string
          seat_hold_minutes?: number
          sibling_amount?: number
          updated_at?: string
        }
        Update: {
          confirmed_at?: string | null
          created_at?: string
          early_bird_amount?: number
          early_bird_ends_on?: string | null
          id?: string
          ihtt_also_pays_in_house?: boolean
          late_fee_amount?: number
          league_id?: string
          season_id?: string
          seat_hold_minutes?: number
          sibling_amount?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "season_settings_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "season_settings_season_id_fkey"
            columns: ["season_id"]
            isOneToOne: true
            referencedRelation: "seasons"
            referencedColumns: ["id"]
          },
        ]
      }
      seasons: {
        Row: {
          age_cutoff_date: string | null
          created_at: string
          dates_confirmed_at: string | null
          ends_on: string | null
          id: string
          is_current: boolean
          label: string | null
          late_registration_until: string | null
          league_id: string
          locked_at: string | null
          registration_closes_on: string | null
          registration_opens_on: string | null
          registration_test_mode: boolean
          school_year_start: string | null
          starts_on: string | null
          updated_at: string
          year: string | null
        }
        ComputedFields: never
        Insert: {
          age_cutoff_date?: string | null
          created_at?: string
          dates_confirmed_at?: string | null
          ends_on?: string | null
          id?: string
          is_current?: boolean
          label?: string | null
          late_registration_until?: string | null
          league_id?: string
          locked_at?: string | null
          registration_closes_on?: string | null
          registration_opens_on?: string | null
          registration_test_mode?: boolean
          school_year_start?: string | null
          starts_on?: string | null
          updated_at?: string
          year?: string | null
        }
        Update: {
          age_cutoff_date?: string | null
          created_at?: string
          dates_confirmed_at?: string | null
          ends_on?: string | null
          id?: string
          is_current?: boolean
          label?: string | null
          late_registration_until?: string | null
          league_id?: string
          locked_at?: string | null
          registration_closes_on?: string | null
          registration_opens_on?: string | null
          registration_test_mode?: boolean
          school_year_start?: string | null
          starts_on?: string | null
          updated_at?: string
          year?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "seasons_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
        ]
      }
      site_content: {
        Row: {
          content_key: string
          content_type: string
          content_value: string
          created_at: string
          display_order: number
          id: string
          notes: string | null
          page: string
          section: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content_key: string
          content_type?: string
          content_value: string
          created_at?: string
          display_order?: number
          id?: string
          notes?: string | null
          page: string
          section: string
          updated_at?: string
        }
        Update: {
          content_key?: string
          content_type?: string
          content_value?: string
          created_at?: string
          display_order?: number
          id?: string
          notes?: string | null
          page?: string
          section?: string
          updated_at?: string
        }
        Relationships: []
      }
      situation_articles: {
        Row: {
          age_band: string
          body: string | null
          category: string | null
          created_at: string
          id: string
          slug: string | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          age_band?: string
          body?: string | null
          category?: string | null
          created_at?: string
          id?: string
          slug?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          age_band?: string
          body?: string | null
          category?: string | null
          created_at?: string
          id?: string
          slug?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      situation_quiz_attempts: {
        Row: {
          answered_at: string
          id: string
          is_correct: boolean
          question_id: string
          selected_option: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answered_at?: string
          id?: string
          is_correct: boolean
          question_id: string
          selected_option: string
          user_id: string
        }
        Update: {
          answered_at?: string
          id?: string
          is_correct?: boolean
          question_id?: string
          selected_option?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "situation_quiz_attempts_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "situation_quiz_questions"
            referencedColumns: ["id"]
          },
        ]
      }
      situation_quiz_questions: {
        Row: {
          correct_option: string
          created_at: string
          explanation: string | null
          id: string
          options: NonNullable<Json>
          position_key: string | null
          prompt: string
          situation_id: string
          sort_order: number
          updated_at: string
          why_wrong: Json | null
        }
        ComputedFields: never
        Insert: {
          correct_option: string
          created_at?: string
          explanation?: string | null
          id?: string
          options: NonNullable<Json>
          position_key?: string | null
          prompt: string
          situation_id: string
          sort_order?: number
          updated_at?: string
          why_wrong?: Json | null
        }
        Update: {
          correct_option?: string
          created_at?: string
          explanation?: string | null
          id?: string
          options?: NonNullable<Json>
          position_key?: string | null
          prompt?: string
          situation_id?: string
          sort_order?: number
          updated_at?: string
          why_wrong?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "situation_quiz_questions_situation_id_fkey"
            columns: ["situation_id"]
            isOneToOne: false
            referencedRelation: "situations"
            referencedColumns: ["id"]
          },
        ]
      }
      situation_steps: {
        Row: {
          ball: Json | null
          created_at: string
          id: string
          label: string | null
          note: string | null
          positions: NonNullable<Json>
          runners: NonNullable<Json>
          situation_id: string
          step_number: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ball?: Json | null
          created_at?: string
          id?: string
          label?: string | null
          note?: string | null
          positions?: NonNullable<Json>
          runners?: NonNullable<Json>
          situation_id: string
          step_number: number
          updated_at?: string
        }
        Update: {
          ball?: Json | null
          created_at?: string
          id?: string
          label?: string | null
          note?: string | null
          positions?: NonNullable<Json>
          runners?: NonNullable<Json>
          situation_id?: string
          step_number?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "situation_steps_situation_id_fkey"
            columns: ["situation_id"]
            isOneToOne: false
            referencedRelation: "situations"
            referencedColumns: ["id"]
          },
        ]
      }
      situations: {
        Row: {
          age_band: string
          base_state: string
          batted_ball: string | null
          category: string
          created_at: string
          created_by: string | null
          description: string | null
          difficulty: string
          field_zone: string | null
          id: string
          outs: number | null
          slug: string
          sort_order: number
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          age_band?: string
          base_state: string
          batted_ball?: string | null
          category?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          difficulty?: string
          field_zone?: string | null
          id?: string
          outs?: number | null
          slug: string
          sort_order?: number
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          age_band?: string
          base_state?: string
          batted_ball?: string | null
          category?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          difficulty?: string
          field_zone?: string | null
          id?: string
          outs?: number | null
          slug?: string
          sort_order?: number
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "situations_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      support_options: {
        Row: {
          active: boolean | null
          created_at: string | null
          cta_link: string | null
          cta_text: string | null
          description: string | null
          display_order: number | null
          id: string
          image_url: string | null
          tiers: Json | null
          title: string
          type: Database["public"]["Enums"]["support_type"]
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean | null
          created_at?: string | null
          cta_link?: string | null
          cta_text?: string | null
          description?: string | null
          display_order?: number | null
          id?: string
          image_url?: string | null
          tiers?: Json | null
          title: string
          type: Database["public"]["Enums"]["support_type"]
          updated_at?: string | null
        }
        Update: {
          active?: boolean | null
          created_at?: string | null
          cta_link?: string | null
          cta_text?: string | null
          description?: string | null
          display_order?: number | null
          id?: string
          image_url?: string | null
          tiers?: Json | null
          title?: string
          type?: Database["public"]["Enums"]["support_type"]
          updated_at?: string | null
        }
        Relationships: []
      }
      team_aliases: {
        Row: {
          created_at: string
          external_id: string | null
          external_name: string
          first_seen_at: string
          id: string
          last_seen_at: string
          league_id: string
          match_method: string | null
          matched_at: string | null
          matched_by: string | null
          source: string
          source_division: string | null
          source_program: string | null
          team_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          external_id?: string | null
          external_name: string
          first_seen_at?: string
          id?: string
          last_seen_at?: string
          league_id?: string
          match_method?: string | null
          matched_at?: string | null
          matched_by?: string | null
          source: string
          source_division?: string | null
          source_program?: string | null
          team_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          external_id?: string | null
          external_name?: string
          first_seen_at?: string
          id?: string
          last_seen_at?: string
          league_id?: string
          match_method?: string | null
          matched_at?: string | null
          matched_by?: string | null
          source?: string
          source_division?: string | null
          source_program?: string | null
          team_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_aliases_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_aliases_league_team_fkey"
            columns: ["league_id", "team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["league_id", "id"]
          },
        ]
      }
      team_coaches: {
        Row: {
          assigned_date: string | null
          coach_id: string
          id: string
          league_id: string
          primary_contact: boolean | null
          removed_date: string | null
          role: string
          status: string | null
          team_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_date?: string | null
          coach_id: string
          id?: string
          league_id?: string
          primary_contact?: boolean | null
          removed_date?: string | null
          role: string
          status?: string | null
          team_id: string
        }
        Update: {
          assigned_date?: string | null
          coach_id?: string
          id?: string
          league_id?: string
          primary_contact?: boolean | null
          removed_date?: string | null
          role?: string
          status?: string | null
          team_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_coaches_coach_id_fkey"
            columns: ["coach_id"]
            isOneToOne: false
            referencedRelation: "coaches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_coaches_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_coaches_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "team_roster_counts"
            referencedColumns: ["team_id"]
          },
          {
            foreignKeyName: "team_coaches_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      team_important_dates: {
        Row: {
          created_at: string
          date_type: string
          date_value: string
          description: string | null
          id: string
          is_recurring: boolean | null
          team_id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date_type?: string
          date_value: string
          description?: string | null
          id?: string
          is_recurring?: boolean | null
          team_id: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          date_type?: string
          date_value?: string
          description?: string | null
          id?: string
          is_recurring?: boolean | null
          team_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_important_dates_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "team_roster_counts"
            referencedColumns: ["team_id"]
          },
          {
            foreignKeyName: "team_important_dates_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      team_rosters: {
        Row: {
          created_at: string | null
          id: string
          jersey_number: string | null
          joined_date: string | null
          league_id: string
          player_id: string
          position_primary: string | null
          position_secondary: string | null
          removal_reason: string | null
          removed_date: string | null
          season_year: number
          status: string | null
          team_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          jersey_number?: string | null
          joined_date?: string | null
          league_id?: string
          player_id: string
          position_primary?: string | null
          position_secondary?: string | null
          removal_reason?: string | null
          removed_date?: string | null
          season_year: number
          status?: string | null
          team_id: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          jersey_number?: string | null
          joined_date?: string | null
          league_id?: string
          player_id?: string
          position_primary?: string | null
          position_secondary?: string | null
          removal_reason?: string | null
          removed_date?: string | null
          season_year?: number
          status?: string | null
          team_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "team_rosters_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tr_league_player_fkey"
            columns: ["league_id", "player_id"]
            isOneToOne: false
            referencedRelation: "league_players"
            referencedColumns: ["league_id", "player_id"]
          },
          {
            foreignKeyName: "tr_league_team_fkey"
            columns: ["league_id", "team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["league_id", "id"]
          },
        ]
      }
      team_tasks: {
        Row: {
          assigned_to: string | null
          completed_at: string | null
          created_at: string
          created_by: string | null
          description: string | null
          due_date: string | null
          id: string
          priority: string | null
          status: string
          task_type: string
          team_id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          priority?: string | null
          status?: string
          task_type?: string
          team_id: string
          title: string
          updated_at?: string
        }
        Update: {
          assigned_to?: string | null
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          priority?: string | null
          status?: string
          task_type?: string
          team_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_tasks_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "coaches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_tasks_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "team_roster_counts"
            referencedColumns: ["team_id"]
          },
          {
            foreignKeyName: "team_tasks_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      teams: {
        Row: {
          color_primary: string | null
          color_secondary: string | null
          created_at: string | null
          current_roster_count: number | null
          division_id: string
          gamechanger_team_id: string | null
          id: string
          last_synced_at: string | null
          league_id: string
          logo_url: string | null
          max_roster_size: number | null
          name: string
          nickname: string | null
          program_id: string
          season_year: number
          status: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          color_primary?: string | null
          color_secondary?: string | null
          created_at?: string | null
          current_roster_count?: number | null
          division_id: string
          gamechanger_team_id?: string | null
          id?: string
          last_synced_at?: string | null
          league_id?: string
          logo_url?: string | null
          max_roster_size?: number | null
          name: string
          nickname?: string | null
          program_id: string
          season_year: number
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          color_primary?: string | null
          color_secondary?: string | null
          created_at?: string | null
          current_roster_count?: number | null
          division_id?: string
          gamechanger_team_id?: string | null
          id?: string
          last_synced_at?: string | null
          league_id?: string
          logo_url?: string | null
          max_roster_size?: number | null
          name?: string
          nickname?: string | null
          program_id?: string
          season_year?: number
          status?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "teams_league_division_fkey"
            columns: ["league_id", "division_id"]
            isOneToOne: false
            referencedRelation: "divisions"
            referencedColumns: ["league_id", "id"]
          },
          {
            foreignKeyName: "teams_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "teams_league_program_fkey"
            columns: ["league_id", "program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["league_id", "id"]
          },
        ]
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
      venue_fields: {
        Row: {
          created_at: string | null
          divisions: string[] | null
          field_name: string | null
          field_number: string
          id: string
          notes: string | null
          status: string | null
          updated_at: string | null
          venue_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          divisions?: string[] | null
          field_name?: string | null
          field_number: string
          id?: string
          notes?: string | null
          status?: string | null
          updated_at?: string | null
          venue_id: string
        }
        Update: {
          created_at?: string | null
          divisions?: string[] | null
          field_name?: string | null
          field_number?: string
          id?: string
          notes?: string | null
          status?: string | null
          updated_at?: string | null
          venue_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "venue_fields_venue_id_fkey"
            columns: ["venue_id"]
            isOneToOne: false
            referencedRelation: "venues"
            referencedColumns: ["id"]
          },
        ]
      }
      venues: {
        Row: {
          address: string | null
          available_days: Json | null
          city: string | null
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          created_at: string | null
          directions: string | null
          field_count: number | null
          has_concessions: boolean | null
          has_lights: boolean | null
          has_restrooms: boolean | null
          id: string
          league_id: string
          name: string
          parking_info: string | null
          season_end: string | null
          season_start: string | null
          state: string | null
          status: string | null
          updated_at: string | null
          zip_code: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          available_days?: Json | null
          city?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string | null
          directions?: string | null
          field_count?: number | null
          has_concessions?: boolean | null
          has_lights?: boolean | null
          has_restrooms?: boolean | null
          id?: string
          league_id?: string
          name: string
          parking_info?: string | null
          season_end?: string | null
          season_start?: string | null
          state?: string | null
          status?: string | null
          updated_at?: string | null
          zip_code?: string | null
        }
        Update: {
          address?: string | null
          available_days?: Json | null
          city?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string | null
          directions?: string | null
          field_count?: number | null
          has_concessions?: boolean | null
          has_lights?: boolean | null
          has_restrooms?: boolean | null
          id?: string
          league_id?: string
          name?: string
          parking_info?: string | null
          season_end?: string | null
          season_start?: string | null
          state?: string | null
          status?: string | null
          updated_at?: string | null
          zip_code?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "venues_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
        ]
      }
      volunteer_signups: {
        Row: {
          created_at: string
          email: string
          experience: string | null
          id: string
          interest_areas: string[]
          name: string
          notes: string | null
          phone: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          experience?: string | null
          id?: string
          interest_areas?: string[]
          name: string
          notes?: string | null
          phone?: string | null
          status?: string
        }
        Update: {
          created_at?: string
          email?: string
          experience?: string | null
          id?: string
          interest_areas?: string[]
          name?: string
          notes?: string | null
          phone?: string | null
          status?: string
        }
        Relationships: []
      }
      worklist_done: {
        Row: {
          done_at: string
          done_by: string | null
          id: string
          item_key: string
          league_id: string
        }
        ComputedFields: never
        Insert: {
          done_at?: string
          done_by?: string | null
          id?: string
          item_key: string
          league_id?: string
        }
        Update: {
          done_at?: string
          done_by?: string | null
          id?: string
          item_key?: string
          league_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "worklist_done_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      roster_eligible: {
        Row: {
          division_id: string | null
          league_id: string | null
          player_id: string | null
          program_id: string | null
          registration_id: string | null
          season_id: string | null
        }
        ComputedFields: never
        Insert: {
          division_id?: string | null
          league_id?: string | null
          player_id?: string | null
          program_id?: string | null
          registration_id?: string | null
          season_id?: string | null
        }
        Update: {
          division_id?: string | null
          league_id?: string | null
          player_id?: string | null
          program_id?: string | null
          registration_id?: string | null
          season_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "registrations_league_division_fkey"
            columns: ["league_id", "division_id"]
            isOneToOne: false
            referencedRelation: "divisions"
            referencedColumns: ["league_id", "id"]
          },
          {
            foreignKeyName: "registrations_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "registrations_league_player_fkey"
            columns: ["league_id", "player_id"]
            isOneToOne: false
            referencedRelation: "league_players"
            referencedColumns: ["league_id", "player_id"]
          },
          {
            foreignKeyName: "registrations_league_program_fkey"
            columns: ["league_id", "program_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["league_id", "id"]
          },
          {
            foreignKeyName: "registrations_league_season_fkey"
            columns: ["league_id", "season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["league_id", "id"]
          },
        ]
      }
      team_roster_counts: {
        Row: {
          active_count: number | null
          effective_max: number | null
          effective_min: number | null
          team_id: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      v_parent_evaluation_scores: {
        Row: {
          catching: number | null
          evaluation_event_id: string | null
          fielding: number | null
          hitting: number | null
          is_final: boolean | null
          league_id: string | null
          overall: number | null
          parent_summary: string | null
          player_id: string | null
          running: number | null
          season_id: string | null
          throwing: number | null
        }
        ComputedFields: never
        Insert: {
          catching?: number | null
          evaluation_event_id?: string | null
          fielding?: number | null
          hitting?: number | null
          is_final?: boolean | null
          league_id?: string | null
          overall?: number | null
          parent_summary?: string | null
          player_id?: string | null
          running?: number | null
          season_id?: string | null
          throwing?: number | null
        }
        Update: {
          catching?: number | null
          evaluation_event_id?: string | null
          fielding?: number | null
          hitting?: number | null
          is_final?: boolean | null
          league_id?: string | null
          overall?: number | null
          parent_summary?: string | null
          player_id?: string | null
          running?: number | null
          season_id?: string | null
          throwing?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "evaluations_league_event_fk"
            columns: ["league_id", "evaluation_event_id"]
            isOneToOne: false
            referencedRelation: "evaluation_events"
            referencedColumns: ["league_id", "id"]
          },
          {
            foreignKeyName: "evaluations_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evaluations_league_player_fk"
            columns: ["league_id", "player_id"]
            isOneToOne: false
            referencedRelation: "league_players"
            referencedColumns: ["league_id", "player_id"]
          },
          {
            foreignKeyName: "evaluations_league_season_fk"
            columns: ["league_id", "season_id"]
            isOneToOne: false
            referencedRelation: "seasons"
            referencedColumns: ["league_id", "id"]
          },
        ]
      }
      v_player_current: {
        Row: {
          baseball_age: number | null
          birth_cert_on_file: boolean | null
          date_of_birth: string | null
          division_name: string | null
          first_name: string | null
          grade_at_registration: number | null
          household_id: string | null
          jersey_number: string | null
          kind: string | null
          last_name: string | null
          lifecycle: string | null
          offer: string | null
          paid: boolean | null
          payment: string | null
          player_id: string | null
          preferred_name: string | null
          primary_guardian_email: string | null
          primary_guardian_name: string | null
          primary_guardian_phone: string | null
          program_name: string | null
          registration_id: string | null
          seat: string | null
          team_id: string | null
          team_name: string | null
          waiver_status: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      v_player_evaluation_summary: {
        Row: {
          division_id: string | null
          evaluation_event_id: string | null
          evaluator_count: number | null
          league_id: string | null
          mean_catching: number | null
          mean_fielding: number | null
          mean_hitting: number | null
          mean_overall: number | null
          mean_running: number | null
          mean_throwing: number | null
          player_id: string | null
          scored_overall_count: number | null
          z_overall: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "evaluations_league_event_fk"
            columns: ["league_id", "evaluation_event_id"]
            isOneToOne: false
            referencedRelation: "evaluation_events"
            referencedColumns: ["league_id", "id"]
          },
          {
            foreignKeyName: "evaluations_league_id_fkey"
            columns: ["league_id"]
            isOneToOne: false
            referencedRelation: "leagues"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evaluations_league_player_fk"
            columns: ["league_id", "player_id"]
            isOneToOne: false
            referencedRelation: "league_players"
            referencedColumns: ["league_id", "player_id"]
          },
        ]
      }
      v_roster_coach: {
        Row: {
          first_name: string | null
          jersey_number: string | null
          last_name: string | null
          player_id: string | null
          position_primary: string | null
          position_secondary: string | null
          preferred_name: string | null
          primary_guardian_email: string | null
          primary_guardian_name: string | null
          primary_guardian_phone: string | null
          team_id: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      v_roster_family: {
        Row: {
          coach_email: string | null
          coach_name: string | null
          coach_phone: string | null
          coach_role: string | null
          first_name: string | null
          jersey_number: string | null
          player_id: string | null
          preferred_name: string | null
          team_id: string | null
          team_name: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      v_roster_social_export: {
        Row: {
          division_name: string | null
          first_name: string | null
          jersey_number: string | null
          last_name: string | null
          team_name: string | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      add_my_player: {
        Args: {
          _allergies: string
          _conditions: string
          _date_of_birth: string
          _first_name: string
          _gender: string
          _household_id: string
          _jersey_size: string
          _last_name: string
          _medical_notes: string
          _medications: string
          _preferred_name: string
          _school: string
        }
        Returns: string
      }
      add_to_my_cart: { Args: { _registration_id: string }; Returns: string }
      apply_cart_code: {
        Args: { _cart_id: string; _code: string }
        Returns: Json
      }
      apply_role_discount: {
        Args: { _discount_id: string; _note: string; _registration_id: string }
        Returns: string
      }
      approve_comp: {
        Args: {
          _amount: number
          _assistance_request_id?: string
          _reason: string
          _registration_id: string
        }
        Returns: string
      }
      approve_role_request: {
        Args: { notes?: string; request_id: string }
        Returns: boolean
      }
      assign_first_user_admin: { Args: { _user_id: string }; Returns: boolean }
      calendar_is_public: { Args: { _calendar_id: string }; Returns: boolean }
      can_see_household_contact: {
        Args: { _household_id: string }
        Returns: boolean
      }
      can_see_player_medical_as_guardian: {
        Args: { _player_id: string }
        Returns: boolean
      }
      can_see_player_pii: { Args: { _player_id: string }; Returns: boolean }
      cart_amount_due: { Args: { _cart_id: string }; Returns: number }
      cart_balance: { Args: { _cart_id: string }; Returns: Json }
      cart_expected_amount: { Args: { _cart_id: string }; Returns: number }
      cart_lines: { Args: { _cart_id: string }; Returns: Json }
      change_season_dates: {
        Args: {
          _acknowledged_moves: number
          _cutoff: string
          _school_year_start: string
          _season_id: string
        }
        Returns: number
      }
      check_schedule_conflict: {
        Args: {
          p_date: string
          p_end_time: string
          p_exclude_game_id?: string
          p_exclude_practice_id?: string
          p_start_time: string
          p_venue_id: string
        }
        Returns: boolean
      }
      checkout_session_input: { Args: { _cart_id: string }; Returns: Json }
      choose_offline_payment: { Args: { _cart_id: string }; Returns: Json }
      close_ledger_period: { Args: { _period: string }; Returns: Json }
      complete_call_task: { Args: { _id: string }; Returns: undefined }
      coverage_mode_on: { Args: Record<PropertyKey, never>; Returns: boolean }
      create_my_household: {
        Args: {
          _address_line1: string
          _address_line2: string
          _city: string
          _d301_attestation: string
          _first_name: string
          _last_name: string
          _phone: string
          _relationship: string
          _state: string
          _zip_code: string
        }
        Returns: string
      }
      create_player_in_league: {
        Args: { _league_id: string; _player: Json }
        Returns: string
      }
      current_league_id: { Args: Record<PropertyKey, never>; Returns: string }
      current_season: { Args: { p_program_id: string }; Returns: string }
      division_eligibility: {
        Args: { _dob: string; _grade: number; _program_id: string }
        Returns: Json
      }
      email_mfa_session_valid: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      expire_stale_holds: { Args: Record<PropertyKey, never>; Returns: Json }
      family_group_households: {
        Args: { _household_id: string }
        Returns: string[]
      }
      form_min_valid_version: { Args: { _form_key: string }; Returns: number }
      get_coach_contact_for_guardian: {
        Args: { _team_id: string }
        Returns: {
          coach_email: string
          coach_name: string
          coach_phone: string
          coach_role: string
        }[]
      }
      get_current_pick_team: { Args: { draft_id: string }; Returns: string }
      get_current_roster_assignment: {
        Args: { _player_id: string }
        Returns: {
          jersey_number: string
          team_id: string
          team_name: string
        }[]
      }
      get_invitation_by_token: {
        Args: { _token: string }
        Returns: {
          accepted_at: string | null
          created_at: string | null
          division_id: string | null
          email: string
          expires_at: string | null
          first_name: string
          id: string
          invited_by: string | null
          last_name: string
          league_id: string
          phone: string | null
          program_id: string | null
          status: string | null
          team_id: string | null
          token: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "coach_invitations"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_primary_guardian_for_player: {
        Args: { _player_id: string }
        Returns: {
          email: string
          first_name: string
          household_id: string
          last_name: string
          phone: string
        }[]
      }
      get_user_email: { Args: Record<PropertyKey, never>; Returns: string }
      has_admin_access: { Args: { _user_id: string }; Returns: boolean }
      has_any_role: {
        Args: {
          _roles: Database["public"]["Enums"]["app_role"][]
          _user_id: string
        }
        Returns: boolean
      }
      has_document_on_file: {
        Args: { _doc_type: string; _player_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      ingest_payment_event: { Args: { _e: Json }; Returns: Json }
      is_cleared_coach: { Args: { _user_id: string }; Returns: boolean }
      is_coach_of: { Args: { _team_id: string }; Returns: boolean }
      is_coach_of_player: { Args: { _player_id: string }; Returns: boolean }
      is_commissioner_for: {
        Args: { _division_id?: string; _program_id: string; _user_id: string }
        Returns: boolean
      }
      is_evaluator_role: { Args: { _user_id: string }; Returns: boolean }
      is_guardian_of_household: {
        Args: { _household_id: string }
        Returns: boolean
      }
      is_guardian_of_player: { Args: { _player_id: string }; Returns: boolean }
      is_training_editor: { Args: { _user_id: string }; Returns: boolean }
      is_training_viewer: { Args: { _user_id: string }; Returns: boolean }
      ledger_period_totals: { Args: { _period: string }; Returns: Json }
      list_call_tasks: {
        Args: Record<PropertyKey, never>
        Returns: {
          body: string
          cart_id: string
          contact: string
          created_at: string
          done: boolean
          household_name: string
          id: string
        }[]
      }
      list_registrations: {
        Args: Record<PropertyKey, never>
        Returns: {
          amount_due: number
          division_id: string
          division_name: string
          forms_required: number
          forms_signed: number
          hold_reason: string
          household_id: string
          household_name: string
          lifecycle: string
          on_hold_until: string
          payment: string
          player_id: string
          player_name: string
          program_id: string
          program_name: string
          program_type: string
          registration_id: string
          seat: string
          waiver_status: string
        }[]
      }
      lock_my_cart: { Args: { _cart_id: string }; Returns: Json }
      log_player_access: {
        Args: {
          _access_type: string
          _accessed_fields?: Json
          _player_id: string
        }
        Returns: undefined
      }
      mark_worklist_done: { Args: { _item_key: string }; Returns: undefined }
      mfa_satisfied: { Args: Record<PropertyKey, never>; Returns: boolean }
      my_registration_status: {
        Args: Record<PropertyKey, never>
        Returns: {
          amount_due: number
          checkout_id: string
          division_name: string
          due_on: string
          forms_required: number
          forms_signed: number
          hold_reason: string
          lifecycle: string
          next_form_title: string
          on_hold_until: string
          pay_by_check: boolean
          payment: string
          player_id: string
          program_name: string
          reference_code: string
          registration_id: string
          seat: string
        }[]
      }
      my_team_waiver_badges: {
        Args: Record<PropertyKey, never>
        Returns: {
          player_id: string
          player_name: string
          team_id: string
          team_name: string
          waiver: string
        }[]
      }
      price_cart_lines: {
        Args: {
          _as_of: string
          _cart_id: string
          _items: Json
          _settings: Json
        }
        Returns: Json
      }
      program_open_issues: { Args: { _program_id: string }; Returns: string[] }
      publish_form_version: {
        Args: {
          _body: string
          _form_key: string
          _require_resign: boolean
          _title: string
        }
        Returns: string
      }
      purge_expired_assistant_data: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      queue_call_task: {
        Args: { _cart_id: string; _key: string; _reason: string }
        Returns: undefined
      }
      queue_registration_confirmation: {
        Args: { _cart_id: string }
        Returns: undefined
      }
      recompute_cart_payment: { Args: { _cart_id: string }; Returns: string }
      record_heartbeat: {
        Args: { _detail: Json; _job_key: string; _ok: boolean }
        Returns: undefined
      }
      record_offline_payment: {
        Args: {
          _amount: number
          _cart_id: string
          _method: string
          _note: string
        }
        Returns: Json
      }
      redeem_registration_code: {
        Args: {
          _code_id: string
          _discount_applied?: number
          _final_amount?: number
          _original_amount?: number
          _player_id?: string
        }
        Returns: boolean
      }
      refresh_waiver_status: {
        Args: { _registration_id: string }
        Returns: string
      }
      registrar_worklist: {
        Args: Record<PropertyKey, never>
        Returns: {
          amount: number
          detail: string
          due_at: string
          item_key: string
          kind: string
          ref_id: string
          title: string
        }[]
      }
      registration_forms_progress: {
        Args: { _registration_id: string }
        Returns: {
          next_form_key: string
          next_title: string
          required: number
          signed: number
        }[]
      }
      registration_readiness: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      reject_role_request: {
        Args: { notes?: string; request_id: string }
        Returns: boolean
      }
      request_payment_help: {
        Args: { _cart_id: string; _name: string; _phone: string }
        Returns: boolean
      }
      requires_mfa: { Args: { _user_id: string }; Returns: boolean }
      safe_uuid: { Args: { _t: string }; Returns: string }
      season_date_change_impact: {
        Args: { _new_cutoff: string; _season_id: string }
        Returns: number
      }
      set_cart_stripe_session: {
        Args: { _cart_id: string; _session_id: string }
        Returns: undefined
      }
      set_coach_clearance: {
        Args: {
          _coach_id: string
          _date: string
          _expiry: string
          _status: string
        }
        Returns: undefined
      }
      set_coverage_mode: {
        Args: { _note?: string; _on: boolean }
        Returns: boolean
      }
      set_division_fee: {
        Args: { _cost: number; _division_id: string }
        Returns: undefined
      }
      set_payment_plan: {
        Args: { _cart_id: string; _schedule: Json }
        Returns: Json
      }
      sign_registration_form: {
        Args: {
          _attested: boolean
          _form_document_id: string
          _locale?: string
          _photo_release_consent?: boolean
          _registration_id: string
          _typed_name: string
          _user_agent?: string
        }
        Returns: Json
      }
      start_my_registration: {
        Args: {
          _choice?: string
          _grade: number
          _player_id: string
          _program_id: string
        }
        Returns: Json
      }
      treasurer_report: { Args: { _months?: number }; Returns: Json }
      unsubscribe_by_token: {
        Args: { _category?: string; _token: string }
        Returns: boolean
      }
      validate_registration_code: {
        Args: { _code: string; _division_id?: string; _program_id?: string }
        Returns: {
          code_id: string
          discount_type: string
          discount_value: number
          error_message: string
          is_valid: boolean
        }[]
      }
    }
    Enums: {
      app_role:
        | "admin"
        | "moderator"
        | "user"
        | "coach"
        | "commissioner"
        | "board_member"
        | "parent"
        | "registrar"
        | "treasurer"
        | "background_checks"
      delivery_status:
        | "pending"
        | "sent"
        | "delivered"
        | "opened"
        | "bounced"
        | "complained"
        | "failed"
        | "suppressed"
      notification_channel: "email" | "sms" | "push" | "call_task"
      notification_priority: "urgent" | "normal" | "digest"
      notification_status:
        | "pending"
        | "approved"
        | "queued"
        | "sending"
        | "sent"
        | "failed"
        | "cancelled"
      program_type: "in_house" | "travel" | "ihtt" | "travel_tryout" | "clinic"
      resource_category:
        | "drill"
        | "practice_plan"
        | "safety_guide"
        | "administrative"
      support_type: "donation" | "sponsorship" | "volunteer" | "merchandise"
      suppression_reason:
        | "hard_bounce"
        | "complaint"
        | "unsubscribe"
        | "manual"
        | "invalid"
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
      app_role: [
        "admin",
        "moderator",
        "user",
        "coach",
        "commissioner",
        "board_member",
        "parent",
        "registrar",
        "treasurer",
        "background_checks",
      ],
      delivery_status: [
        "pending",
        "sent",
        "delivered",
        "opened",
        "bounced",
        "complained",
        "failed",
        "suppressed",
      ],
      notification_channel: ["email", "sms", "push", "call_task"],
      notification_priority: ["urgent", "normal", "digest"],
      notification_status: [
        "pending",
        "approved",
        "queued",
        "sending",
        "sent",
        "failed",
        "cancelled",
      ],
      program_type: ["in_house", "travel", "ihtt", "travel_tryout", "clinic"],
      resource_category: [
        "drill",
        "practice_plan",
        "safety_guide",
        "administrative",
      ],
      support_type: ["donation", "sponsorship", "volunteer", "merchandise"],
      suppression_reason: [
        "hard_bounce",
        "complaint",
        "unsubscribe",
        "manual",
        "invalid",
      ],
    },
  },
} as const
