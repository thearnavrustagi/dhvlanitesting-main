import { createClient, SupabaseClient } from '@supabase/supabase-js';


export interface UserAttempt {
  phonemeId: number;
  firstRating: number;
  secondRating?: number;
  timestamp: string;
}

export interface SurveyData {
  priorAwareness: string;
  techniqueHelpfulness: string;
  noviceLearnerBenefit: string;
  explanationHelpfulness: string;
  feedbackEffectiveness: string;
  improvements: string;
}

export interface UserSession {
  userData: {
    name: string;
    age: string;
    nativeLanguage: string;
    gender: string;
  };
  attempts: UserAttempt[];
  currentPhonemeIndex: number;
  isComplete: boolean;
  surveyData?: SurveyData;
}

const STORAGE_KEY = 'dhvani_session';

export const saveSession = async (session: UserSession): Promise<void> => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  await saveToSupabase(session);
};

export const loadSession = (): UserSession | null => {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : null;
};

export const clearSession = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};

// Initialize Supabase client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

export interface DatabaseSession {
  id?: number;
  user_name: string;
  age: string;
  native_language: string;
  gender: string;
  is_complete: boolean;
  created_at?: string;
}

export interface DatabaseAttempt {
  id?: number;
  session_id: number;
  phoneme_id: number;
  first_rating: number;
  second_rating?: number;
  timestamp: string;
}

export interface DatabaseSurvey {
  id?: number;
  session_id: number;
  prior_awareness: string;
  technique_helpfulness: string;
  novice_learner_benefit: string;
  explanation_helpfulness: string;
  feedback_effectiveness: string;
  improvements: string;
}

export const saveToSupabase = async (session: UserSession): Promise<void> => {
  try {
    // 1. First check if user exists
    const { data: existingSession, error: searchError } = await supabase
      .from('sessions')
      .select('id')
      .eq('user_name', session.userData.name)
      .single();

    let sessionId: number;

    if (existingSession) {
      // Update existing session
      const { data: updatedSession, error: updateError } = await supabase
        .from('sessions')
        .update({
          age: session.userData.age,
          native_language: session.userData.nativeLanguage,
          gender: session.userData.gender,
          is_complete: session.isComplete,
        })
        .eq('id', existingSession.id)
        .select()
        .single();

      if (updateError) throw updateError;
      sessionId = existingSession.id;
    } else {
      // Create new session
      const { data: newSession, error: sessionError } = await supabase
        .from('sessions')
        .insert({
          user_name: session.userData.name,
          age: session.userData.age,
          native_language: session.userData.nativeLanguage,
          gender: session.userData.gender,
          is_complete: session.isComplete,
        })
        .select()
        .single();

      if (sessionError) throw sessionError;
      sessionId = newSession.id;
    }

    // 2. Handle attempts - only save attempts that haven't been saved yet
    if (session.attempts.length > 0) {
      // Get existing attempts for this session
      const { data: existingAttempts, error: existingAttemptsError } = await supabase
        .from('attempts')
        .select('phoneme_id, first_rating, second_rating')
        .eq('session_id', sessionId);

      if (existingAttemptsError) throw existingAttemptsError;

      // Filter out attempts that should be added or updated
      const attemptsToProcess = session.attempts.filter(attempt => {
        const existingAttempt = existingAttempts?.find(
          existing => existing.phoneme_id === attempt.phonemeId
        );

        if (!existingAttempt) {
          // Only add new attempts if they have at least a first rating
          return attempt.firstRating !== undefined;
        }

        // Update only if second_rating is newly added or changed
        return (
          attempt.secondRating !== undefined &&
          attempt.secondRating !== existingAttempt.second_rating
        );
      });

      for (const attempt of attemptsToProcess) {
        const existingAttempt = existingAttempts?.find(
          existing => existing.phoneme_id === attempt.phonemeId
        );

        if (existingAttempt) {
          // Update existing attempt with second rating
          const { error: updateError } = await supabase
            .from('attempts')
            .update({
              second_rating: attempt.secondRating,
              timestamp: attempt.timestamp,
            })
            .eq('session_id', sessionId)
            .eq('phoneme_id', attempt.phonemeId);

          if (updateError) throw updateError;
        } else {
          // Insert new attempt
          const { error: insertError } = await supabase
            .from('attempts')
            .insert({
              session_id: sessionId,
              phoneme_id: attempt.phonemeId,
              first_rating: attempt.firstRating,
              second_rating: attempt.secondRating,
              timestamp: attempt.timestamp,
            });

          if (insertError) throw insertError;
        }
      }
    }

    // 3. Save survey data if it exists (update if exists, insert if new)
    if (session.surveyData) {
      const { data: existingSurvey } = await supabase
        .from('surveys')
        .select('id')
        .eq('session_id', sessionId)
        .single();

      const surveyData = {
        session_id: sessionId,
        prior_awareness: session.surveyData.priorAwareness,
        technique_helpfulness: session.surveyData.techniqueHelpfulness,
        novice_learner_benefit: session.surveyData.noviceLearnerBenefit,
        explanation_helpfulness: session.surveyData.explanationHelpfulness,
        feedback_effectiveness: session.surveyData.feedbackEffectiveness,
        improvements: session.surveyData.improvements,
      };

      if (existingSurvey) {
        const { error: updateError } = await supabase
          .from('surveys')
          .update(surveyData)
          .eq('id', existingSurvey.id);

        if (updateError) throw updateError;
      } else {
        const { error: insertError } = await supabase
          .from('surveys')
          .insert(surveyData);

        if (insertError) throw insertError;
      }
    }
  } catch (error) {
    console.error('Error saving to Supabase:', error);
    throw error;
  }
};

export const loadFromSupabase = async (sessionId: number): Promise<UserSession | null> => {
  try {
    // 1. Load session data
    const { data: sessionData, error: sessionError } = await supabase
      .from('sessions')
      .select('*')
      .eq('id', sessionId)
      .single();

    if (sessionError) throw sessionError;
    if (!sessionData) return null;

    // 2. Load attempts
    const { data: attemptsData, error: attemptsError } = await supabase
      .from('attempts')
      .select('*')
      .eq('session_id', sessionId);

    if (attemptsError) throw attemptsError;

    // 3. Load survey data
    const { data: surveyData, error: surveyError } = await supabase
      .from('surveys')
      .select('*')
      .eq('session_id', sessionId)
      .single();

    if (surveyError && surveyError.code !== 'PGRST116') throw surveyError;

    // Transform data back to application format
    const userSession: UserSession = {
      userData: {
        name: sessionData.user_name,
        age: sessionData.age,
        nativeLanguage: sessionData.native_language,
        gender: sessionData.gender,
      },
      attempts: attemptsData.map((attempt: { phoneme_id: any; first_rating: any; second_rating: any; timestamp: any; }) => ({
        phonemeId: attempt.phoneme_id,
        firstRating: attempt.first_rating,
        secondRating: attempt.second_rating,
        timestamp: attempt.timestamp,
      })),
      currentPhonemeIndex: 0, // You might want to store this in the database as well
      isComplete: sessionData.is_complete,
      surveyData: surveyData ? {
        priorAwareness: surveyData.prior_awareness,
        techniqueHelpfulness: surveyData.technique_helpfulness,
        noviceLearnerBenefit: surveyData.novice_learner_benefit,
        explanationHelpfulness: surveyData.explanation_helpfulness,
        feedbackEffectiveness: surveyData.feedback_effectiveness,
        improvements: surveyData.improvements,
      } : undefined,
    };

    return userSession;
  } catch (error) {
    console.error('Error loading from Supabase:', error);
    throw error;
  }
};