"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { HINDI_PHONEMES, PHONEME_CATEGORIES } from '@/lib/phonemes';
import { loadSession, saveSession, clearSession, UserSession, UserAttempt, SurveyData } from '@/lib/storage';
import FeedbackSurvey from '@/components/FeedbackSurvey';

interface UserData {
  name: string;
  age: string;
  gender: string;
  nativeLanguage: string;
}

interface UserRegistrationProps {
  onComplete: (data: UserData) => void;
}

const UserRegistration: React.FC<UserRegistrationProps> = ({ onComplete }) => {
  const [userData, setUserData] = useState<UserData>({
    name: '',
    age: '',
    gender: '',
    nativeLanguage: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete(userData);
  };

  return (
    <Card className="w-full max-w-md mx-auto border-slate-200">
      <CardHeader>
        <CardTitle className="text-center text-xl text-slate-800">Welcome to Dhvani</CardTitle>
        <p className="text-center text-slate-600 mt-2">Practice Hindi pronunciation</p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-slate-700">Name</Label>
            <Input 
              id="name"
              placeholder="Enter your name"
              value={userData.name}
              onChange={(e) => setUserData({...userData, name: e.target.value})}
              className="border-slate-200"
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="age" className="text-slate-700">Age</Label>
            <Input 
              id="age"
              type="number"
              placeholder="Enter your age"
              value={userData.age}
              onChange={(e) => setUserData({...userData, age: e.target.value})}
              className="border-slate-200"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="gender" className="text-slate-700">Gender</Label>
            <Select 
              value={userData.gender} 
              onValueChange={(value) => setUserData({...userData, gender: value})}
              required
            >
              <SelectTrigger className="border-slate-200">
                <SelectValue placeholder="Select your gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
                <SelectItem value="other">Other</SelectItem>
                <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="nativeLanguage" className="text-slate-700">Native Language</Label>
            <Input 
              id="nativeLanguage"
              placeholder="Enter your native language"
              value={userData.nativeLanguage}
              onChange={(e) => setUserData({...userData, nativeLanguage: e.target.value})}
              className="border-slate-200"
              required
            />
          </div>

          <Button type="submit" className="w-full bg-slate-800 hover:bg-slate-700">
            Start Practice
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

interface PhonemeDisplayProps {
  phoneme: typeof HINDI_PHONEMES[0];
}

const PhonemeDisplay: React.FC<PhonemeDisplayProps> = ({ phoneme }) => {
  return (
    <div className="text-center py-16 px-6">
      <div className="text-9xl font-bold text-slate-800 mb-6">{phoneme.character}</div>
      <div className="text-3xl font-medium text-slate-600">{phoneme.romanized}</div>
    </div>
  );
};

interface RatingFormProps {
  onSubmit: (rating: string) => void;
}

const RatingForm: React.FC<RatingFormProps> = ({ onSubmit }) => {
  const [rating, setRating] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating) {
      onSubmit(rating);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 py-4">
      <div className="text-center mb-4">
        <h3 className="text-lg font-medium text-slate-800">How well did you pronounce it?</h3>
        <p className="text-slate-600 text-sm">Rate your pronunciation from 1 to 5</p>
      </div>
      <RadioGroup value={rating || ""} onValueChange={setRating} className="flex justify-center gap-4">
        {[1, 2, 3, 4, 5].map((value) => (
          <div key={value} className="flex flex-col items-center space-y-2">
            <RadioGroupItem 
              value={value.toString()} 
              id={`rating-${value}`}
              className="h-8 w-8"
            />
            <Label 
              htmlFor={`rating-${value}`}
              className="text-sm text-slate-600"
            >
              {value}
            </Label>
          </div>
        ))}
      </RadioGroup>
      <Button 
        type="submit" 
        disabled={!rating}
        className="w-full bg-slate-800 hover:bg-slate-700 mt-6"
      >
        Submit Rating
      </Button>
    </form>
  );
};

interface FeedbackDisplayProps {
  phoneme: typeof HINDI_PHONEMES[0];
  onContinue: () => void;
  attempts: UserAttempt[];
  currentPhonemeIndex: number;
  setShowFeedback: (show: boolean) => void;
  setShowRating: (show: boolean) => void;
}

const FeedbackDisplay: React.FC<FeedbackDisplayProps> = ({ 
  phoneme, 
  onContinue, 
  attempts, 
  currentPhonemeIndex,
  setShowFeedback,
  setShowRating
}) => {
  const hasSecondRating = attempts.find(a => a.phonemeId === currentPhonemeIndex)?.secondRating;

  return (
    <div className="space-y-6 p-6 bg-slate-50">
      <div className="space-y-6">
        {/* Visualization Image */}
        <div className="bg-white rounded-lg p-4 flex justify-center">
          <img 
            src={phoneme.image}
            alt={`Pronunciation diagram for ${phoneme.character}`}
            className="rounded-lg shadow-sm max-w-full h-auto"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = "/api/placeholder/400/300";
              console.log(`Failed to load image for phoneme: ${phoneme.character}`);
            }}
          />
        </div>

        {/* Main Description */}
        <div>
          <h3 className="font-medium text-slate-800 mb-2">How to Make This Sound</h3>
          <p className="text-slate-600">{phoneme.description}</p>
        </div>

        {/* Step by Step Guide */}
        <div className="bg-white rounded-lg p-4 space-y-4">
          {/* Tongue Position */}
          <div>
            <h4 className="text-sm font-semibold text-slate-700 flex items-center gap-2">
              <span className="bg-slate-100 rounded-full w-6 h-6 flex items-center justify-center text-xs">1</span>
              Position Your Tongue
            </h4>
            <p className="text-sm text-slate-600 mt-1 ml-8">{phoneme.tonguePosition}</p>
          </div>

          {/* Mechanism */}
          <div>
            <h4 className="text-sm font-semibold text-slate-700 flex items-center gap-2">
              <span className="bg-slate-100 rounded-full w-6 h-6 flex items-center justify-center text-xs">2</span>
              Make the Sound
            </h4>
            <p className="text-sm text-slate-600 mt-1 ml-8">{phoneme.mechanism}</p>
          </div>

          {/* Check Yourself */}
          <div>
            <h4 className="text-sm font-semibold text-slate-700 flex items-center gap-2">
              <span className="bg-slate-100 rounded-full w-6 h-6 flex items-center justify-center text-xs">3</span>
              Check If You're Doing It Right
            </h4>
            <p className="text-sm text-slate-600 mt-1 ml-8">{phoneme.successCheck}</p>
          </div>
        </div>

        {/* Practice Words */}
        <div>
          <h3 className="font-medium text-slate-800 mb-3">Practice with These Words</h3>
          <div className="flex flex-wrap gap-2">
            {phoneme.practiceWords.map((word, index) => (
              <div 
                key={index} 
                className="bg-white px-4 py-2 rounded-lg border border-slate-200 text-sm text-slate-700 shadow-sm"
              >
                {word}
              </div>
            ))}
          </div>
        </div>

        {/* English Approximation */}
        {phoneme.englishApproximation && (
          <div className="bg-slate-100 rounded-lg p-4">
            <h3 className="font-medium text-slate-800 mb-1 text-sm">English Comparison</h3>
            <p className="text-sm text-slate-600">{phoneme.englishApproximation}</p>
          </div>
        )}
      </div>

      <div className="pt-4 border-t border-slate-200">
        {!hasSecondRating ? (
          <div className="space-y-3">
            <p className="text-sm text-slate-600 text-center">
              Now try pronouncing it again using these tips!
            </p>
            <Button 
              onClick={() => {
                setShowFeedback(false);
                setShowRating(false);
              }} 
              className="w-full bg-slate-800 hover:bg-slate-700"
            >
              Try Second Attempt
            </Button>
          </div>
        ) : (
          <Button 
            onClick={onContinue} 
            className="w-full bg-slate-800 hover:bg-slate-700"
          >
            Next Phoneme
          </Button>
        )}
      </div>
    </div>
  );
};

const DhvaniApp: React.FC = () => {
  const [stage, setStage] = useState<'registration' | 'practice' | 'survey' | 'complete'>('registration');
  const [userData, setUserData] = useState<UserData | null>(null);
  const [currentPhonemeIndex, setCurrentPhonemeIndex] = useState(0);
  const [attempts, setAttempts] = useState<UserAttempt[]>([]);
  const [surveyData, setSurveyData] = useState<SurveyData | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [showRating, setShowRating] = useState(false);

  useEffect(() => {
    const savedSession = loadSession();
    if (savedSession) {
      setUserData(savedSession.userData);
      setCurrentPhonemeIndex(savedSession.currentPhonemeIndex);
      setAttempts(savedSession.attempts);
      setSurveyData(savedSession.surveyData || null);
      setStage(savedSession.isComplete ? 'complete' : savedSession.surveyData ? 'complete' : 'practice');
    }
  }, []);

  useEffect(() => {
    if (userData) {
      const session: UserSession = {
        userData,
        attempts,
        currentPhonemeIndex,
        isComplete: stage === 'complete',
        surveyData: surveyData || undefined
      };
      saveSession(session);
    }
  }, [userData, attempts, currentPhonemeIndex, stage, surveyData]);

  const handleRegistrationComplete = (data: UserData) => {
    setUserData(data);
    setStage('practice');
  };

  const handleRating = (rating: string) => {
    const currentAttempt = attempts.find(a => a.phonemeId === currentPhonemeIndex);
    
    if (!currentAttempt) {
      const newAttempt: UserAttempt = {
        phonemeId: currentPhonemeIndex,
        firstRating: parseInt(rating),
        timestamp: new Date().toISOString()
      };
      setAttempts(prev => [...prev, newAttempt]);
    } else if (!currentAttempt.secondRating) {
      const updatedAttempt: UserAttempt = {
        ...currentAttempt,
        secondRating: parseInt(rating)
      };
      setAttempts(prev => prev.map(a => 
        a.phonemeId === currentPhonemeIndex ? updatedAttempt : a
      ));
    }
    setShowFeedback(true);
    setShowRating(false);
  };

  const handleContinue = () => {
    const currentAttempt = attempts.find(a => a.phonemeId === currentPhonemeIndex);
    
    if (!currentAttempt?.secondRating) {
      setShowFeedback(false);
      setShowRating(false);
    } else {
      if (currentPhonemeIndex === HINDI_PHONEMES.length - 1) {
        setStage('survey');
      } else {
        setCurrentPhonemeIndex(currentPhonemeIndex + 1);
        setShowFeedback(false);
        setShowRating(false);
      }
    }
  };

  const handleReset = () => {
    clearSession();
    setStage('registration');
    setUserData(null);
    setCurrentPhonemeIndex(0);
    setAttempts([]);
    setSurveyData(null);
    setShowFeedback(false);
    setShowRating(false);
  };

  if (stage === 'registration') {
    return <UserRegistration onComplete={handleRegistrationComplete} />;
  }

  if (stage === 'survey') {
    return (
      <Card className="w-full max-w-2xl mx-auto border-slate-200">
        <CardHeader>
          <CardTitle className="text-center">Help Us Improve!</CardTitle>
          <p className="text-center text-slate-600 mt-2">
            Please take a moment to share your feedback about the learning experience
          </p>
        </CardHeader>
        <CardContent>
          <FeedbackSurvey 
            onComplete={(newSurveyData) => {
              setSurveyData(newSurveyData);
              setStage('complete');
            }}
          />
        </CardContent>
      </Card>
    );
  }

  if (stage === 'complete') {
    const handleExportData = () => {
      const data = {
        userData,
        attempts: attempts.map(attempt => ({
          ...attempt,
          phoneme: HINDI_PHONEMES[attempt.phonemeId]
        })),
        surveyData
      };

      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `dhvani-progress-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    };

    return (
      <Card className="w-full max-w-2xl mx-auto border-slate-200">
        <CardHeader>
          <CardTitle className="text-center">Practice Complete!</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center mb-6">
            <p className="text-slate-600">Thank you for participating in this survey, {userData?.name}!</p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-slate-800">Your Progress:</h3>
              <Button 
                onClick={handleExportData}
                variant="outline"
                className="text-sm"
              >
                Export Data
              </Button>
            </div>
            {PHONEME_CATEGORIES.map(category => {
              const categoryAttempts = attempts.filter(attempt => 
                HINDI_PHONEMES[attempt.phonemeId].category === category
              );
              
              if (categoryAttempts.length === 0) return null;

              return (
                <div key={category} className="space-y-2">
                  <h4 className="text-sm font-medium text-slate-700">{category}</h4>
                  <div className="grid gap-2 p-3 bg-slate-50 rounded-lg">
                    {categoryAttempts.map((attempt, idx) => {
                      const phoneme = HINDI_PHONEMES[attempt.phonemeId];
                      const improvement = attempt.secondRating ? 
                        attempt.secondRating - attempt.firstRating : 0;

                      return (
                        <div key={idx} className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <span className="text-xl font-medium">{phoneme.character}</span>
                            <span className="text-slate-600">({phoneme.romanized})</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-slate-600">
                              First: {attempt.firstRating}/5
                              {attempt.secondRating && (
                                <> → Second: {attempt.secondRating}/5
                                  <span className={improvement > 0 ? 'text-green-600 ml-1' : 'text-slate-400 ml-1'}>
                                    ({improvement > 0 ? '+' : ''}{improvement})
                                  </span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-6 border-t border-slate-200">
            <Button 
              onClick={handleReset}
              className="w-full bg-slate-800 hover:bg-slate-700"
            >
              Start New Session
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  const currentPhoneme = HINDI_PHONEMES[currentPhonemeIndex];

  return (
    <Card className="w-full max-w-md mx-auto border-slate-200">
      <CardHeader className="border-b border-slate-100">
        <div className="flex justify-between items-center">
          <CardTitle className="text-lg text-slate-800">Practice Hindi Pronunciation</CardTitle>
          <span className="text-sm text-slate-500">
            {currentPhonemeIndex + 1} of {HINDI_PHONEMES.length}
          </span>
        </div>
        <div className="text-sm text-slate-500 mt-1">
          {attempts.find(a => a.phonemeId === currentPhonemeIndex)?.firstRating ? "Attempt 2" : "Attempt 1"}
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <PhonemeDisplay phoneme={currentPhoneme} />
        {!showRating && !showFeedback && (
          <div className="p-6 text-center">
            <Button 
              onClick={() => setShowRating(true)}
              className="bg-slate-800 hover:bg-slate-700"
            >
              {attempts.find(a => a.phonemeId === currentPhonemeIndex)?.firstRating 
                ? "Rate Second Attempt" 
                : "Rate First Attempt"}
            </Button>
          </div>
        )}
        {showRating && !showFeedback && (
          <RatingForm onSubmit={handleRating} />
        )}
        {showFeedback && (
          <FeedbackDisplay 
            phoneme={currentPhoneme}
            onContinue={handleContinue}
            attempts={attempts}
            currentPhonemeIndex={currentPhonemeIndex}
            setShowFeedback={setShowFeedback}
            setShowRating={setShowRating}
          />
        )}
      </CardContent>
    </Card>
  );
};

export default DhvaniApp;